import { one, query, run, transact } from './database.mjs';

export const schoolSchema=`
 CREATE TABLE IF NOT EXISTS school_students(
  uid TEXT PRIMARY KEY REFERENCES users(id),external_id TEXT UNIQUE,grade TEXT,
  learner_level TEXT,support TEXT NOT NULL DEFAULT '{}'
 );
 CREATE TABLE IF NOT EXISTS parent_links(
  parent TEXT NOT NULL REFERENCES users(id),student TEXT NOT NULL REFERENCES school_students(uid),
  PRIMARY KEY(parent,student)
 );
 CREATE TABLE IF NOT EXISTS learning_journeys(
  run_id TEXT PRIMARY KEY REFERENCES arcade_runs(id),uid TEXT NOT NULL REFERENCES users(id),
  lesson TEXT NOT NULL,score INTEGER,accuracy INTEGER,completed_at TEXT
 );
 CREATE TABLE IF NOT EXISTS classroom_arcade(
  assignment TEXT PRIMARY KEY REFERENCES assignments(id), questions TEXT NOT NULL
 );
 CREATE TABLE IF NOT EXISTS classroom_arcade_runs(
  run_id TEXT PRIMARY KEY REFERENCES arcade_runs(id), assignment TEXT NOT NULL REFERENCES classroom_arcade(assignment),
  completed_at TEXT, score INTEGER, accuracy INTEGER
 );
 CREATE INDEX IF NOT EXISTS idx_classroom_arcade_assignment ON classroom_arcade_runs(assignment);
 CREATE TABLE IF NOT EXISTS teacher_courses(
  id TEXT PRIMARY KEY, teacher TEXT NOT NULL REFERENCES users(id), title TEXT NOT NULL,
  description TEXT NOT NULL, level TEXT NOT NULL, lesson TEXT REFERENCES content(id), created_at TEXT NOT NULL
 );
 CREATE INDEX IF NOT EXISTS idx_teacher_courses_owner ON teacher_courses(teacher,created_at);
`;

export async function studentAssignments(uid){
 return query(`SELECT a.id,a.lesson,a.title,c.name,
  CASE WHEN ca.assignment IS NOT NULL THEN 1 ELSE 0 END AS custom,
  CASE WHEN EXISTS(SELECT 1 FROM classroom_arcade_runs car JOIN arcade_runs r ON r.id=car.run_id
   WHERE car.assignment=a.id AND r.uid=m.uid AND car.completed_at IS NOT NULL) THEN 1
   WHEN ca.assignment IS NULL AND EXISTS(SELECT 1 FROM activity e WHERE e.uid=m.uid AND (
    (a.lesson LIKE 'arcade/%' AND e.kind='arcade' AND e.target=substr(a.lesson,8)) OR
    (a.lesson LIKE 'videos/%' AND e.kind='video' AND e.target=substr(a.lesson,8)) OR
    (e.kind='lesson' AND e.target=a.lesson))) THEN 1 ELSE 0 END AS completed
  FROM assignments a JOIN classrooms c ON c.id=a.room JOIN members m ON m.room=a.room
  LEFT JOIN classroom_arcade ca ON ca.assignment=a.id WHERE m.uid=? ORDER BY c.name,a.title,a.id`,uid);
}

const levels=['Complete Beginner','Beginner','Intermediate','Advanced'];
export async function effectiveProfile(user){
 const profile=JSON.parse(user.profile);
 const record=user.role==='student'?await one('SELECT grade,learner_level,support FROM school_students WHERE uid=?',user.id):null;
 if(!record)return profile;
 const supports=JSON.parse(record.support);
 return {
  ...profile,
  level:levels.includes(record.learner_level)?record.learner_level:profile.level,
  grade:typeof record.grade==='string'&&record.grade.trim()?record.grade.trim():profile.grade,
  gradeLocked:typeof record.grade==='string'&&record.grade.trim().length>0,
  english:Math.max(profile.english,supports.largeText===true?120:100),
  arabic:Math.max(profile.arabic,supports.largeText===true?125:100),
  motion:profile.motion||supports.reducedMotion===true,
  audioInstructions:profile.audioInstructions||supports.audioInstructions===true,
  simplified:profile.simplified||supports.shortSteps===true,
  schoolAssist:supports.untimed===true
 };
}
export async function linkedChildren(parent){
 const linked=await query(`SELECT u.id,u.profile,s.grade FROM parent_links l JOIN users u ON u.id=l.student
 JOIN school_students s ON s.uid=u.id WHERE l.parent=? AND u.role='student' ORDER BY u.id`,parent);
 return Promise.all(linked.map(async child=>{
  const display=JSON.parse(child.profile);
  const counts=await one(`SELECT COUNT(CASE WHEN kind='lesson' THEN 1 END) AS lessons,
  COUNT(CASE WHEN kind='video' THEN 1 END) AS videos,
  COALESCE(SUM(xp),0) AS xp FROM activity WHERE uid=?`,child.id);
  const games=await query('SELECT game,score,accuracy FROM arcade_bests WHERE uid=? ORDER BY score DESC',child.id);
  const needsPractice=await one('SELECT COUNT(*) AS count FROM mastery WHERE uid=? AND misses>hits',child.id);
  const recent=await query("SELECT kind,target,at FROM activity WHERE uid=? AND kind IN ('lesson','video','arcade','writing','boss') ORDER BY at DESC LIMIT 6",child.id);
  const total=(await one('SELECT COUNT(*) AS count FROM content')).count;
  const assignments=await studentAssignments(child.id);
  return {id:child.id,name:display.name,grade:child.grade,...counts,total,games,recent,assignments,recommendation:needsPractice.count?'Review difficult words and try another practice round.':'Continue with the next lesson and its Arcade challenge.'};
 }));
}
export async function classLearning(room){
 const students=await query(`
  SELECT u.id,u.profile,s.grade,s.support
  FROM members m JOIN users u ON u.id=m.uid AND u.role='student'
  LEFT JOIN school_students s ON s.uid=u.id WHERE m.room=?
 `,room);
 const summary=await query(`
  SELECT m.uid,COUNT(CASE WHEN a.kind='lesson' THEN 1 END) AS lessons,
   COUNT(CASE WHEN a.kind='arcade' THEN 1 END) AS games,MAX(a.at) AS latest
  FROM members m LEFT JOIN activity a ON a.uid=m.uid WHERE m.room=? GROUP BY m.uid
 `,room);
 const progress=new Map(summary.map(entry=>[entry.uid,entry]));
 return students.map(({id,profile,grade,support})=>{
  const settings=JSON.parse(support||'{}');
  return {name:JSON.parse(profile).name,grade,lessons:progress.get(id)?.lessons||0,games:progress.get(id)?.games||0,latest:progress.get(id)?.latest,
   accommodations:[['largeText','Larger text'],['reducedMotion','Reduced motion'],['audioInstructions','Audio instructions'],['shortSteps','Short steps'],['untimed','Untimed games']].filter(([key])=>settings[key]===true).map(([,title])=>title)};
 });
}
export async function seedSchoolDemo(defaults,passwordHash){
 if(process.env.LUGHA_ENABLE_DEMOS!=='1'||process.env.VERCEL)return;
 if(await one("SELECT 1 FROM users WHERE id='demo-teacher'"))return;
 const secret=process.env.LUGHA_LOCAL_DEMO_PASSWORD;
 if(!secret||secret.length<10)throw Error('Set a local demo password of at least 10 characters.');
 const password=passwordHash(secret);
 await transact(async()=>{
  const accounts=[
   ['demo-student','student','Amina (fictional)'],
   ['demo-second','student2','Kareem (fictional)'],
   ['demo-parent','parent','Demo parent'],
   ['demo-teacher','teacher','Demo teacher']
  ];
  for(const [uid,account,name] of accounts){
   const role=account==='student2'?'student':account;
   await run('INSERT OR IGNORE INTO users VALUES(?,?,?,?,?)',uid,account+'@lugha.example',password,role,JSON.stringify({...defaults,name,onboarded:true}));
  }
  await run('INSERT OR IGNORE INTO school_students VALUES(?,?,?,?,?)','demo-student','fiction-A','Grade 5','Beginner',JSON.stringify({largeText:true,reducedMotion:true,shortSteps:true,untimed:true}));
  await run('INSERT OR IGNORE INTO school_students VALUES(?,?,?,?,?)','demo-second','fiction-B','Grade 7','Intermediate','{}');
  for(const uid of ['demo-student','demo-second']){
   await run('INSERT OR IGNORE INTO parent_links VALUES(?,?)','demo-parent',uid);
   await run('INSERT OR IGNORE INTO classrooms VALUES(?,?,?,0)','DEMOCLASS','demo-teacher','Fictional Arabic class');
   await run('INSERT OR IGNORE INTO members VALUES(?,?)','DEMOCLASS',uid);
  }
 });
}

/* Teacher view: how every student in a classroom is doing, plus the class average. */
export async function classProgress(room){
 const day=n=>new Date(Date.now()-n*864e5).toISOString();
 const roster=await query("SELECT u.id,u.profile,s.grade FROM members m JOIN users u ON u.id=m.uid AND u.role='student' LEFT JOIN school_students s ON s.uid=u.id WHERE m.room=?",room);
 const stats=new Map((await query(
  "SELECT m.uid,COALESCE(SUM(a.xp),0) AS xp,COUNT(CASE WHEN a.kind='lesson' THEN 1 END) AS lessons,COUNT(CASE WHEN a.kind IN ('arcade','game') THEN 1 END) AS games,COUNT(CASE WHEN a.kind='video' THEN 1 END) AS videos,AVG(CASE WHEN a.kind IN ('lesson','boss','game') THEN a.score END) AS score,COUNT(DISTINCT CASE WHEN a.at>=? THEN substr(a.at,1,10) END) AS days7,COUNT(DISTINCT CASE WHEN a.at>=? THEN substr(a.at,1,10) END) AS days30,MAX(a.at) AS latest FROM members m LEFT JOIN activity a ON a.uid=m.uid WHERE m.room=? GROUP BY m.uid",
  day(7),day(30),room)).map(r=>[r.uid,r]));
 const students=roster.map(({id,profile,grade})=>{
  const p=JSON.parse(profile||'{}'),r=stats.get(id)||{};
  return {uid:id,name:p.name||'Learner',grade:grade||p.grade||'',level:p.level||'',xp:Number(r.xp||0),lessons:Number(r.lessons||0),games:Number(r.games||0),videos:Number(r.videos||0),
   score:r.score==null?null:Math.round(Number(r.score)),days7:Number(r.days7||0),days30:Number(r.days30||0),latest:r.latest||null};
 }).sort((a,b)=>a.name.localeCompare(b.name));
 const mean=key=>students.length?Math.round(10*students.reduce((n,s)=>n+s[key],0)/students.length)/10:0;
 const scored=students.filter(s=>s.score!==null);
 const weekAgo=day(7);
 return {students,average:{
  count:students.length,xp:mean('xp'),lessons:mean('lessons'),games:mean('games'),videos:mean('videos'),days7:mean('days7'),
  score:scored.length?Math.round(scored.reduce((n,s)=>n+s.score,0)/scored.length):null,
  active7:students.filter(s=>s.latest&&s.latest>=weekAgo).length,
  needAttention:students.filter(s=>!s.latest||s.latest<weekAgo).length
 }};
}
export async function studentActivity(room,uid){
 if(!(await one('SELECT 1 AS ok FROM members WHERE room=? AND uid=?',room,uid)))return [];
 return query("SELECT kind,target,xp,at,score FROM activity WHERE uid=? AND kind NOT IN ('answer','freeze','shop') ORDER BY at DESC LIMIT 40",uid);
}

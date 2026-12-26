import {adminOverview,manageSchool} from './school-admin.mjs';
import {postgresEnabled} from './postgres.mjs';
import {supabaseAuth,demoAllowed} from './supabase-auth.mjs';
import {googleClientId,verifyGoogleToken,googleDomainAllowed,googleDomains} from './google-auth.mjs';
import { tutorTopics } from './public/tutor-topics.mjs';
import { effectiveProfile, linkedChildren, classLearning, classProgress, studentActivity, schoolSchema, seedSchoolDemo, studentAssignments } from './school.mjs';
import { cabinets } from './public/arcade-engine.mjs';
import { arcadeSchema, arcadeService } from './arcade-service.mjs';
import { query, one, run, batch, transact } from './database.mjs';
import { WORLD_COUNT } from './public/quest-levels.mjs';
import { tierFor } from './public/grade.mjs';
import { sceneById, characterById } from './public/call-data.mjs';
import { teachingIds as schoolIds } from './public/teachings.mjs';
import { STANDARD_TEACHINGS } from './public/standard-arabic.mjs';
import { levelNumber, xpForLevel } from './public/levels.mjs';
const teachingIds = schoolIds.concat(STANDARD_TEACHINGS.map(t => t.id));
const BADGE_IDS = ['first-steps','placed','word-collector','word-hoarder','course-1','course-5','perfect','game-on','game-master','chatterbox','conversationalist','streak-3','streak-7','everyday','level-5'];
const GAME_KINDS = ['match','memory','build','listen','speed'];
const REWARD_DAILY_CAP = 150;
const emailSet = name => new Set((process.env[name] || '').toLowerCase().split(/[\s,;]+/).filter(Boolean));
const teacherEmails = () => emailSet('LUGHA_TEACHER_EMAILS');
const adminEmails = () => emailSet('LUGHA_ADMIN_EMAILS');
import { socialSchema, streakCalc, friendsSummary, addFriend, removeFriend, nudgeFriend, searchStudents, sendFriendRequest, respondFriendRequest, cancelFriendRequest, pendingRequestCount, FREEZE_COST, MAX_FREEZES, GOALS } from './social.mjs';
import { studio, studioTry, studioSchema } from './course-studio.mjs';
import { adminTools, adminSchema, ADMIN_PATHS, getSettings, publicSettings } from './admin-tools.mjs';
import {getPronunciation,listPronunciations,uploadPronunciation} from './pronunciation-storage.mjs';

import { createHash, randomBytes, randomInt, scryptSync, timingSafeEqual } from 'node:crypto';

import { lessons as starter, worlds, games, scenes, cosmetics } from './public/content.mjs';

const schema = `
 CREATE TABLE IF NOT EXISTS rate_limits(key TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,email TEXT UNIQUE,password TEXT,role TEXT NOT NULL,profile TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid TEXT NOT NULL REFERENCES users(id),expires INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS content(id TEXT PRIMARY KEY,data TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS attempts(id TEXT PRIMARY KEY,uid TEXT NOT NULL REFERENCES users(id),kind TEXT NOT NULL,target TEXT NOT NULL,questions TEXT NOT NULL,position INTEGER DEFAULT 0,misses INTEGER DEFAULT 0,finished INTEGER DEFAULT 0);
 CREATE TABLE IF NOT EXISTS activity(uid TEXT NOT NULL REFERENCES users(id),key TEXT NOT NULL,kind TEXT NOT NULL,target TEXT NOT NULL,xp INTEGER NOT NULL,gems INTEGER NOT NULL,at TEXT NOT NULL,score INTEGER,PRIMARY KEY(uid,key));
 CREATE TABLE IF NOT EXISTS lesson_viewing(uid TEXT NOT NULL REFERENCES users(id),lesson TEXT NOT NULL REFERENCES content(id),slide INTEGER NOT NULL,visited TEXT NOT NULL,completed_at TEXT,PRIMARY KEY(uid,lesson));
 CREATE TABLE IF NOT EXISTS study(uid TEXT NOT NULL REFERENCES users(id),lesson TEXT NOT NULL,at TEXT NOT NULL,PRIMARY KEY(uid,lesson));
 CREATE TABLE IF NOT EXISTS mastery(uid TEXT NOT NULL REFERENCES users(id),word TEXT NOT NULL,hits INTEGER DEFAULT 0,misses INTEGER DEFAULT 0,due INTEGER NOT NULL,PRIMARY KEY(uid,word));
 CREATE TABLE IF NOT EXISTS inventory(uid TEXT NOT NULL REFERENCES users(id),item INTEGER NOT NULL,PRIMARY KEY(uid,item));
 CREATE TABLE IF NOT EXISTS classrooms(id TEXT PRIMARY KEY,teacher TEXT NOT NULL REFERENCES users(id),name TEXT NOT NULL,visible INTEGER DEFAULT 0);
 CREATE TABLE IF NOT EXISTS members(room TEXT REFERENCES classrooms(id),uid TEXT REFERENCES users(id),PRIMARY KEY(room,uid));
 CREATE TABLE IF NOT EXISTS assignments(id TEXT PRIMARY KEY,room TEXT REFERENCES classrooms(id),lesson TEXT NOT NULL,title TEXT NOT NULL);
`;
let ready;
export function initialize(){
 if (!ready) ready=seed().catch(error=>{ready=undefined;throw error;});
 return ready;
}
async function seed(){
 const statements=[...(postgresEnabled()?[]:(schema+arcadeSchema+schoolSchema+socialSchema+';'+studioSchema+';'+adminSchema).split(';').map(x=>x.trim()).filter(Boolean)), ...starter.map(lesson=>({sql:'INSERT OR IGNORE INTO content VALUES(?,?)',args:[lesson.id,JSON.stringify(lesson)]}))];
 await batch(statements);
 if(!postgresEnabled())await seedSchoolDemo(defaults,passwordHash);
}
const id = ()=>randomBytes(24).toString('hex');
const hash = value=>createHash('sha256').update(value).digest('hex');
const dayFormat=new Intl.DateTimeFormat('en-CA',{timeZone:process.env.LUGHA_TIME_ZONE||'Asia/Dubai',year:'numeric',month:'2-digit',day:'2-digit'});
const dayOf = (time)=>dayFormat.format(new Date(time));
const today = (offset=0)=>dayOf(Date.now()+offset*86400000);
const weekOf = time=>{
 const date=new Date(dayOf(time)+'T00:00:00Z');
 date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);
 return date.toISOString().slice(0,10);
};
const defaults = {name:'Explorer',level:'Complete Beginner',goal:'Everyday Arabic',mode:'Normal',minutes:10,theme:'Light',avatar:'🦊',english:100,arabic:100,spacing:1.55,speed:.85,motion:false,audioInstructions:false,sound:false,onboarded:false,equipped:-1,leaderboard:false};
const ttsCache=new Map();
const GRADE_LIST=['KG','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'];
const streakKinds=['lesson','boss','game','writing','video','revision','arcade'];
const curriculum = async()=> (await query('SELECT data FROM content ORDER BY rowid')).map(row=>JSON.parse(row.data));
function passwordHash(password,salt=id()) {return salt+':'+scryptSync(password,salt,64).toString('hex');}
export async function setRole(email,role){
 await initialize();
 if(!email||!['student','parent','teacher','admin'].includes(role))throw Error('Usage: node server.mjs role EMAIL student|teacher|admin');
 if(!(await run('UPDATE users SET role=? WHERE email=?',role,email.toLowerCase())).changes)throw Error('Register this email first.');
}
export function fail(code,message){throw Object.assign(new Error(message),{code});}
function text(value,length=120){return typeof value==='string'?value.trim().slice(0,length):'';}
async function getUser(req){
 const token=/\blugha=([a-f0-9]{48})(?:;|$)/.exec(req.headers.cookie||'')?.[1];
 return token && one('SELECT users.* FROM sessions JOIN users ON users.id=sessions.uid WHERE token=? AND expires>?',hash(token),Date.now());
}
async function session(res,uid,remember=true){
 const token=id();
 await run('INSERT INTO sessions VALUES(?,?,?)',hash(token),uid,Date.now()+(remember?30*86400000:12*3600000));
 res.setHeader('Set-Cookie','lugha='+token+'; Path=/; HttpOnly; SameSite=Lax'+(remember?'; Max-Age=2592000':'')+((process.env.LUGHA_HTTPS==='1'||process.env.VERCEL)?'; Secure':''));
}
/* ---- OpenRouter key pool: OPENROUTER_API_KEYS="k1,k2,k3" (or one OPENROUTER_API_KEY). Calls rotate between keys and fail over. ---- */
function orKeys(){return String(process.env.OPENROUTER_API_KEYS||process.env.OPENROUTER_API_KEY||'').split(',').map(x=>x.trim()).filter(Boolean);}
let orTurn=0;
function orKey(){const keys=orKeys();return keys.length?keys[orTurn++%keys.length]:'';}
/* One chat call with automatic key rotation and model fallback. Returns the text of the reply. */
async function orChat(messages,{max=700,json=false,models,pdf=false,slow=false}={}){
 const keys=orKeys();
 if(!keys.length)throw Object.assign(new Error('AI is not set up on the server yet.'),{status:503});
 const list=models||[process.env.OPENROUTER_CALL_MODEL||'anthropic/claude-haiku-5.5',process.env.OPENROUTER_MODEL||'google/gemini-2.5-flash-lite'];
 let last=0;
 for(const model of list){
  for(let k=0;k<keys.length;k++){
   const key=keys[(orTurn++)%keys.length];
   let r;
   try{
    r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},signal:AbortSignal.timeout(pdf||slow?90000:30000),body:JSON.stringify({model,max_tokens:max,reasoning:{enabled:false},...(json?{response_format:{type:'json_object'}}:{}),...(pdf?{plugins:[{id:'file-parser',pdf:{engine:'mistral-ocr'}}]}:{}),messages})});
   }catch{last=599;continue;}
   if(r.ok){const out=(await r.json()).choices?.[0]?.message?.content;if(out)return out;last=502;continue;}
   last=r.status;
   if(r.status===429||r.status===401||r.status===402||r.status===403)continue; // try the next key
   break; // this model rejected the request: try the next model
  }
 }
 throw Object.assign(new Error(last===429?'The assistant is busy. Try again in a moment.':'The assistant could not answer right now.'),{status:502});
}
/* ---- picture vetting: find candidates, then an AI reviewer looks at each one and must approve it ---- */
const WIKI_HEADERS={'User-Agent':'LUGHA-school-app/1.0 (educational)'};
async function wikiJson(url){const r=await fetch(url,{headers:WIKI_HEADERS,signal:AbortSignal.timeout(6000)});return r.ok?await r.json():null;}
async function pictureCandidates(q){
 const urls=[];
 const add=u=>{try{const x=new URL(u);if(x.protocol==='https:'&&['upload.wikimedia.org','thumb.wikimedia.org'].includes(x.hostname)&&!urls.includes(u))urls.push(u);}catch{/* skip */}};
 const summary=await wikiJson('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(q.replace(/ /g,'_'))+'?redirect=true').catch(()=>null);
 if(summary?.type==='standard'&&summary.thumbnail?.source)add(summary.thumbnail.source);
 const found=await wikiJson('https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent(q)+'&gsrlimit=3&gsrnamespace=0&prop=pageimages&piprop=thumbnail&pithumbsize=480&format=json&origin=*').catch(()=>null);
 Object.values(found?.query?.pages||{}).sort((x,y)=>(x.index||9)-(y.index||9)).forEach(p=>p?.thumbnail?.source&&add(p.thumbnail.source));
 return urls.slice(0,3);
}
async function vetPicture(q,topic){
 let settled=true;
 try{
  for(const url of await pictureCandidates(q)){
   const r=await fetch(url,{headers:WIKI_HEADERS,signal:AbortSignal.timeout(7000)}).catch(()=>null);
   if(!r?.ok)continue;
   const type=(r.headers.get('content-type')||'').split(';')[0],buf=Buffer.from(await r.arrayBuffer());
   if(!/^image\/(jpeg|png|webp)$/.test(type)||buf.length>600000)continue;
   const uri='data:'+type+';base64,'+buf.toString('base64');
   let verdict;
   try{
    verdict=await orChat([{role:'system',content:'You are a strict child-safety reviewer for a school learning app (students aged 5 to 17). Decide whether ONE picture may be shown next to a vocabulary word. Approve ONLY if ALL are true: (1) it clearly and literally shows what the word means, in a simple way a child understands; (2) it is wholesome and calm: no violence, weapons, injury, death, skeletons, corpses, thin or suffering people, nudity, sexual or suggestive content, drugs, alcohol, gambling, scary or disturbing art or sculptures, politics, war, religious controversy, adverts or brands, memes; (3) it is a clear photograph or simple illustration, not a map, chart, screenshot, collage or painting of a battle. If you have ANY doubt, reject. Reply ONLY with JSON: {"approve":true,"reason":"short"} or {"approve":false,"reason":"short"}.'},{role:'user',content:[{type:'text',text:'Word: "'+q+'". Lesson topic: "'+(topic||'Arabic vocabulary')+'". May this picture be shown to students?'},{type:'image_url',image_url:{url:uri}}]}],{max:120,json:true});
   }catch{settled=false;continue;} // could not review: do not show it, and try again later
   let ok=false;
   try{ok=JSON.parse(String(verdict).replace(/^```(?:json)?|```$/g,'').trim()).approve===true;}catch{ok=false;}
   if(ok)return {settled:true,result:{data:uri,vetted:true,credit:'Image from Wikipedia, checked for school use'}};
  }
 }catch{settled=false;}
 return {settled,result:{data:null}};
}
/* AI calls are not rate limited while on prototype keys. Set LUGHA_AI_LIMITS=1 to bring the limits back. */
const AI_LIMIT_KEYS=/^(ask-guests|ask-guest:|ask:|img:|img-new|tts:|ai-guests|ai-guest:|ai:|call:|studio:|studio-ocr:|studio-revise:)/;
async function limit(key,max,ms){
 if(process.env.LUGHA_AI_LIMITS!=='1'&&AI_LIMIT_KEYS.test(key))return;
 const now=Date.now();
 const counted=await one(
  `INSERT INTO rate_limits(key,hits,expires) VALUES(?,1,?)
   ON CONFLICT(key) DO UPDATE SET
    hits=CASE WHEN expires<=? THEN 1 ELSE hits+1 END,
    expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END
   RETURNING hits`,
  hash(key),now+ms,now,now
 );
 if(counted.hits>max)fail(429,'Too many requests. Try again later.');
}
/* A school usually shares one internet address, so the ceilings per address are high and password guessing
   is limited by counting wrong attempts for each account. */
async function blockGuessing(key,max){
 const row=await one('SELECT hits,expires FROM rate_limits WHERE key=?',hash(key));
 if(row&&row.expires>Date.now()&&row.hits>=max)fail(429,'Too many wrong passwords. Try again in 15 minutes.');
}
function settings(body,current,guest=false){
 const profile={...current};
 for(const [key,values] of Object.entries({mode:['Normal','Special','Dyslexia'],level:['Complete Beginner','Beginner','Intermediate','Advanced'],theme:['Light','Dark','Cream','High contrast'],avatar:['🦊','🌟','🌙','🐪','🌵'],minutes:[5,10,15,20],dailyGoal:GOALS})) if(values.includes(body[key]))profile[key]=body[key];
 for(const key of ['motion','sound','audioInstructions','simplified','readingFont','leaderboard','onboarded','discoverable'])if(typeof body[key]==='boolean')profile[key]=body[key];
 for(const [key,min,max] of [['english',85,145],['arabic',85,175],['spacing',1.3,2.3],['speed',.5,1.25],['videoSpeed',.5,1.5]])if(typeof body[key]==='number')profile[key]=Math.min(max,Math.max(min,body[key]));
 if(GRADE_LIST.includes(body.grade)&&(!profile.grade||guest))profile.grade=body.grade;
 if(text(body.name,32))profile.name=text(body.name,32);
 if(text(body.goal,80))profile.goal=text(body.goal,80);
 if(typeof body.arabicVoice==='string')profile.arabicVoice=text(body.arabicVoice,240);
 return profile;
}
async function award(uid,key,kind,target,xp,gems,score=null){
 return (await run('INSERT OR IGNORE INTO activity VALUES(?,?,?,?,?,?,?,?)',uid,key,kind,target,xp,gems,new Date().toISOString(),score)).changes>0;
}
async function state(user){
 const activity=await query('SELECT * FROM activity WHERE uid=? ORDER BY at DESC',user.id);
 const completed=activity.filter(x=>x.kind==='lesson').map(x=>x.target);
 const bosses=activity.filter(x=>x.kind==='boss').map(x=>Number(x.target));
 const past=new Set(activity.filter(x=>streakKinds.includes(x.kind)).map(x=>dayOf(x.at)));
 const {streak,longest,frozen,left:freezes}=streakCalc(past,activity.filter(x=>x.kind==='freeze').map(x=>dayOf(x.at)));
 const goalWeek=weekOf(Date.now()), savedGoal=JSON.parse(user.profile||'{}').dailyGoal;
 const todayXp=activity.filter(x=>x.xp>0&&dayOf(x.at)===today()).reduce((sum,x)=>sum+x.xp,0);
 const weekXp=activity.filter(x=>x.xp>0&&weekOf(x.at)===goalWeek).reduce((sum,x)=>sum+x.xp,0);
 const mastery=await query('SELECT word,hits,misses,due FROM mastery WHERE uid=?',user.id);
 const xp=activity.reduce((sum,x)=>sum+x.xp,0);
 const gems=activity.reduce((sum,x)=>sum+x.gems,0);
 const level=levelNumber(xp)-1;
 const kindCount=kind=>activity.filter(x=>x.kind===kind).length;
 const arcadeBests=await arcade.bests(user.id);
 const achievements=[
  ['First Steps','Complete a lesson',completed.length>=1],
  ['Alphabet Champion','Clear Alphabet Oasis',bosses.includes(0)],
  ['Vocabulary Master','Master ten vocabulary items',mastery.filter(x=>x.hits>=3).length>=10],
  ['Grammar Genius','Clear Grammar Galaxy',bosses.includes(3)],
  ['Writing Wizard','Complete three writing activities',activity.filter(x=>x.kind==='writing').length>=3],
  ['Conversation Hero','Clear Conversation City',bosses.includes(4)],
  ['Seven-Day Explorer','Learn seven days in a row',longest>=7],
  ['Arabic Master','Clear every world',bosses.length===8],
  ...[[2,'Lesson Pair'],[5,'Oasis Learner'],[10,'Steady Learner'],[20,'Curious Explorer'],[35,'Trail Guide'],[50,'Curriculum Finisher']].map(([n,name])=>[name,'Complete '+n+' lessons',completed.length>=n]),
  ...[[1,'Garden Guide'],[2,'Village Visitor'],[5,'Royal Scribe'],[6,'Desert Guide']].map(([i,name])=>[name,'Clear '+worlds[i][0],bosses.includes(i)]),
  ...[[1,'Game Starter'],[5,'Game Explorer'],[10,'Game Specialist']].map(([n,name])=>[name,n===1?'Complete one mini-game':'Complete '+n+' distinct mini-games',new Set(activity.filter(x=>x.kind==='game').map(x=>x.target)).size>=n]),
  ['First Draft','Complete one writing exercise',kindCount('writing')>=1],
  ['Writing Habit','Complete ten writing exercises',kindCount('writing')>=10],
  ['First Screening','Pass your first video check',kindCount('video')>=1],
  ['Video Explorer','Pass five video checks',kindCount('video')>=5],
  ['Fresh Memory','Finish one revision mission',kindCount('revision')>=1],
  ['Review Routine','Finish five revision missions',kindCount('revision')>=5],
  ['Daily Quest Hero','Complete one daily quest',kindCount('quest')>=1],
  ['Perfect Checkpoint','Complete a boss challenge without errors',kindCount('quiz')>=1],
  ['Gem Collector','Earn 50 gems',activity.reduce((s,a)=>s+Math.max(0,a.gems),0)>=50],
  ['Innovation Champion','Complete a Block Builder mission',arcadeBests.some(x=>x.game==='blocks')],
  ['Cultural Explorer','Complete Cross the Emirates',arcadeBests.some(x=>x.game==='cross')],
  ['Perseverance Hero','Finish a revision mission on five different days',kindCount('revision')>=5]
 ];
 const week=weekOf(Date.now());
 const weeklyCount=activity.filter(x=>x.kind==='lesson'&&weekOf(x.at)===week).length;
 return {uid:user.id,viewing:await query('SELECT lesson,slide,visited,completed_at FROM lesson_viewing WHERE uid=?',user.id),arcadeBests,weeklyCount,week,journeys:await query('SELECT lesson,score,accuracy,completed_at FROM learning_journeys WHERE uid=? AND completed_at IS NOT NULL ORDER BY completed_at DESC LIMIT 30',user.id),profile:await effectiveProfile(user),role:user.role,demo:!!user.demo||user.id.startsWith('demo-'),guest:!user.email,activity,completed,bosses,days:[...past],streak,longest,frozenDays:[...frozen],freezes,freezeCost:FREEZE_COST,maxFreezes:MAX_FREEZES,atRisk:streak>0&&!past.has(today()),today:today(),friendRequests:user.email&&user.role==='student'?await pendingRequestCount(user.id):0,todayXp,weekXp,dailyGoal:GOALS.includes(savedGoal)?savedGoal:20,mastery,xp,gems,level,next:xpForLevel(level+2),base:xpForLevel(level+1),achievements,inventory:(await query('SELECT item FROM inventory WHERE uid=?',user.id)).map(x=>x.item),study:await query('SELECT lesson,at FROM study WHERE uid=? ORDER BY at DESC',user.id),daily:activity.some(x=>x.key==='quest:'+today()),dailyCount:activity.filter(x=>x.kind==='lesson'&&dayOf(x.at)===today()).length,ai:!!(process.env.GEMINI_API_KEY||orKeys().length)};
}
async function openWorld(uid,index){
 return index===0||!!(await one('SELECT 1 FROM activity WHERE uid=? AND key=?',uid,'boss:'+(index-1)));
}
const shuffle = list=>{
 const result=[...list];
 for(let i=result.length-1;i>0;i--){const j=randomInt(i+1);[result[i],result[j]]=[result[j],result[i]];}
 return result;
};
const strip = value=>value.normalize('NFC').replace(/[\u064B-\u065F\u0670]/g,'');
function question(item,pool,type='meaning',size=4,near=[]){
 const key=type==='arabic'||type==='listen'?'ar':'en';
 // wrong answers come from the same world first (so a letter is never offered next to "Elevator"), then from everything
 const close=[...new Set(near.map(x=>x[key]).filter(x=>x!==item[key]))];
 const far=[...new Set(pool.map(x=>x[key]).filter(x=>x!==item[key]&&!close.includes(x)))];
 const options=shuffle([item[key],...[...shuffle(close),...shuffle(far)].slice(0,size-1)]);
 return {type,item:item.id,prompt:type==='listen'?'Listen and choose the matching Arabic.':type==='arabic'?item.en:item.ar,ar:type==='meaning',audio:type==='listen'?item.ar:null,options,answer:item[key],explanation:item.ar+' · '+item.en+' · '+item.say};
}
async function makeQuestions(kind,target,user,difficulty,visual=false){
 const list=await curriculum(),pool=list.flatMap(x=>x.items), size=difficulty==='Gentle'?3:difficulty==='Challenge'?5:4;
 const worldOf=new Map(list.flatMap(l=>l.items.map(i=>[i.id,l.world]))), nearOf=item=>list.filter(l=>l.world===worldOf.get(item.id)).flatMap(l=>l.items);
 const unlocked = new Set([0,...(await query("SELECT target FROM activity WHERE uid=? AND kind='boss'",user.id)).map(row=>Number(row.target)+1)]);
 const accessible=list.filter(x=>unlocked.has(x.world)).flatMap(x=>x.items);
 if(kind==='placement'&&target==='quiz'){
  const sample=[list[0]?.items[0],list.find(x=>x.world===1)?.items[0],list.find(x=>x.world===2)?.items[0],list.find(x=>x.world===3)?.items[0],list.find(x=>x.world===4)?.items[0],list.find(x=>x.world===7)?.items[0]].filter(Boolean);
  return sample.map(x=>question(x,pool,'meaning',4,nearOf(x)));
 }
 if(kind==='lesson'){
  const lesson=list.find(x=>x.id===target);
  if(!lesson||!(await openWorld(user.id,lesson.world)))fail(403,'Finish the previous world to unlock this lesson.');
  await run('INSERT INTO study VALUES(?,?,?) ON CONFLICT(uid,lesson) DO UPDATE SET at=excluded.at',user.id,target,new Date().toISOString());
  return lesson.items.map(x=>question(x,pool,'meaning',size,nearOf(x)));
 }
 if(kind==='boss'){
  const world=Number(target);
  const subset=list.filter(x=>x.world===world);
  if(String(world)!==target||!worlds[world]||!unlocked.has(world)||!subset.length||(await query("SELECT target FROM activity WHERE uid=? AND kind='lesson'",user.id)).filter(row=>subset.some(lesson=>lesson.id===row.target)).length!==subset.length)fail(403,'Complete all lessons in this world first.');
  return shuffle(subset.flatMap(x=>x.items)).slice(0,8).map((x,i)=>question(x,pool,i%2?'arabic':'meaning',size,nearOf(x)));
 }
 if(kind==='revision'&&target==='today'){
  const due=await query('SELECT word FROM mastery WHERE uid=? ORDER BY due<=? DESC, misses DESC, due LIMIT 6',user.id,Date.now());
  return (due.length?due.map(x=>pool.find(y=>y.id===x.word)).filter(Boolean):accessible.slice(0,4)).map(x=>question(x,pool,'meaning',size,nearOf(x)));
 }
 if(kind==='writing'){
  const item=pool.find(x=>x.id===target);
  if(!item)fail(404,'Writing exercise unavailable.');
  return [{type:'trace',prompt:item.ar,item:item.id,answer:'I reviewed my work',explanation:item.ar+' · '+item.en}];
 }
 if(kind==='video'){
  const lesson=list.find(x=>x.id===target);
  if(!lesson)fail(404,'Video lesson unavailable.');
  return lesson.items.slice(0,2).map(x=>question(x,pool,'meaning',size,nearOf(x)));
 }
 const index=Number(target);
 if(kind!=='game'||String(index)!==target||!games[index]||index===11)fail(404,'Choose a world challenge from the adventure map.');
 const words=pool.filter(x=>/^\p{Script=Arabic}{3,}$/u.test(strip(x.ar)));
 const phrases=pool.filter(x=>strip(x.ar).split(' ').length>=2);
 if(index===1){
  const pairs=shuffle(words).slice(0,difficulty==='Gentle'?2:4);
  return [{type:'memory',prompt:'Find the Arabic and English pairs',options:shuffle(pairs.flatMap(x=>[x.ar,x.en])),answer:JSON.stringify(pairs.map(x=>[x.ar,x.en].sort().join('|')).sort()),explanation:pairs.map(x=>x.ar+' · '+x.en).join(' / ')}];
 }
 if(index===3||index===5)return shuffle(index===3?words:phrases).slice(0,4).map(x=>{
  const tokens=index===3?[...strip(x.ar)]:x.ar.split(' ');
  return {type:'order',item:x.id,prompt:x.en,options:shuffle(tokens),answer:tokens.join(index===3?'':' '),join:index===3?'':' ',explanation:x.ar+' · '+x.en};
 });
 if(index===8){const x=shuffle(words)[0];return [{type:'trace',item:x.id,prompt:x.ar,answer:'I reviewed my work',explanation:x.ar+' · '+x.en}];}
 if(index===10)return shuffle(scenes).slice(0,3).map(([title,prompt,answer])=>({type:'choice',ar:true,prompt,options:shuffle([answer,...shuffle(scenes.map(x=>x[2]).filter(x=>x!==answer)).slice(0,size-1)]),answer,explanation:title+' · '+answer}));
 if(index===9)return shuffle(phrases.filter(x=>x.ar.split(' ').length>2)).slice(0,4).map(item=>{
  const tokens=item.ar.split(' ');const answer=tokens.at(-1);tokens[tokens.length-1]='✗';
  return {type:'choice',ar:true,prompt:tokens.join(' ')+'  ·  '+item.en,options:shuffle([answer,...shuffle([...new Set(phrases.map(x=>x.ar.split(' ').at(-1)))].filter(x=>x!==answer)).slice(0,size-1)]),answer,explanation:item.ar+' · '+item.en};
 });
 const listening=index===4&&difficulty==='Challenge'&&phrases.length>=size?phrases:words;
 const selection=index===4?listening:words;
 return shuffle(selection).slice(0,5).map(x=>question(x,selection,index===4&&!visual?'listen':index===4||index===2?'arabic':'meaning',size));
}
function expose(q){const {answer,explanation,...display}=q;return display;}
async function submit(user,body){
 return transact(async()=>{
  const attempt=await one('SELECT * FROM attempts WHERE id=? AND uid=?',text(body.id),user.id);
  if(!attempt||attempt.finished)fail(409,'This activity has already ended. Start a new round to practise again.');
  if(body.position!==attempt.position)fail(409,'This question has already advanced.');
  const questions=JSON.parse(attempt.questions), q=questions[attempt.position];
  const correct=text(body.answer,2000)===q.answer;
  if(attempt.kind==='placement'){
   const position=attempt.position+1,misses=attempt.misses+Number(!correct),finished=position===questions.length;
   await run('UPDATE attempts SET position=?,misses=?,finished=? WHERE id=?',position,misses,+finished,attempt.id);
   if(!finished)return {correct,position,next:expose(questions[position])};
   const points=questions.length-misses;
   return {correct,finished,score:Math.round(points*100/questions.length),recommendation:['Complete Beginner','Beginner','Intermediate','Advanced'][points<=1?0:points<=3?1:points<=5?2:3],state:await state(user)};
  }
  if(q.item && q.type!=='trace'){
   const old=await one('SELECT * FROM mastery WHERE uid=? AND word=?',user.id,q.item);
   const hits=correct?(old?.hits||0)+1:Math.max(0,(old?.hits||0)-1);
   await run('INSERT INTO mastery VALUES(?,?,?,?,?) ON CONFLICT(uid,word) DO UPDATE SET hits=excluded.hits,misses=excluded.misses,due=excluded.due',user.id,q.item,hits,(old?.misses||0)+Number(!correct),Date.now()+(correct?Math.min(30,2**(hits-1)):0)*86400000);
  }
  if(!correct){
   await run('UPDATE attempts SET misses=misses+1 WHERE id=?',attempt.id);
   return {correct,explanation:q.explanation};
  }
  // guessing until it is right earns less than knowing it
  const score=Math.round(100*questions.length/(questions.length+attempt.misses));
  if(q.item&&q.type!=='trace')await award(user.id,'answer:'+attempt.kind+':'+attempt.target+':'+q.item,'answer',q.item,Math.max(2,Math.round(score/10)),0);
  const position=attempt.position+1;
  const finished=position===questions.length;
  await run('UPDATE attempts SET position=?,finished=? WHERE id=?',position,+finished,attempt.id);
  if(!finished)return {correct,position,next:expose(questions[position])};
  const {kind,target}=attempt;
  const key=kind+':'+target+(['game','revision'].includes(kind)?':'+today():'');
  const full=({lesson:50,boss:250,game:30,writing:15,video:20,revision:25})[kind];
  const earned=await award(user.id,key,kind,target,Math.max(5,Math.round(full*score/100)),kind==='boss'?20:kind==='lesson'?5:2,score);
  if(earned&&kind==='boss'&&score===100)await award(user.id,'perfect:'+target,'quiz',target,100,5,score);
  const current=await state(user);
  if(current.dailyCount>=2)await award(user.id,'quest:'+today(),'quest',today(),100,10);
  if(current.weeklyCount>=5)await award(user.id,'weekly:'+current.week,'weekly',current.week,150,12);
  return {correct,finished,score,earned,state:await state(user)};
 });
}
async function bodyOf(req,maxBytes=65536){
 const pieces=[];
 let length=0;
 for await(const chunk of req){
  const bytes=Buffer.from(chunk);
  length+=bytes.byteLength;
  if(length>maxBytes)fail(413,'Request is too large.');
  pieces.push(bytes);
 }
 try{return JSON.parse(Buffer.concat(pieces).toString('utf8')||'{}')||{};}catch{fail(400,'Invalid JSON.');}
}
async function teacherRoom(uid,room){
 const found=await one('SELECT * FROM classrooms WHERE id=? AND teacher=?',room,uid);
 if(!found)fail(403,'This classroom is private.');
 return found;
}
export async function api(req,res,path){
 if(req.method==='GET'&&path==='/api/branding')return {logo:arcade.logo};
 if(process.env.VERCEL&&!postgresEnabled()&&(!process.env.TURSO_DATABASE_URL||!process.env.TURSO_AUTH_TOKEN)){
  if(req.method==='GET'&&path==='/api/state')return {preview:true};
  fail(503,'Saved learning is temporarily unavailable while the school database is being connected.');
 }
 try{
  await initialize();
 }catch(error){
  if(process.env.VERCEL&&req.method==='GET'&&path==='/api/state'&&!req.headers.cookie?.includes('lugha=')){
   console.error('School database initialization failed',error.code||error.name);
   return {preview:true};
  }
  throw error;
 }
 let user=await getUser(req);
 if(user&&(user.disabled_at||user.demo&&!demoAllowed(req.headers.host)))user=null;
 if(req.method==='GET'){
  if(path==='/api/state')return user?state(user):null;
  if(path==='/api/content')return curriculum();
  if(!user)fail(401,'Sign in to continue.');
  if(path==='/api/friends'){if(user.role!=='student'||!user.email)fail(403,'Sign in as a student to use friends.');return friendsSummary(user,{streakKinds});}
  if(path==='/api/pronunciations')return postgresEnabled()?listPronunciations(user):[];
  if(path.startsWith('/api/pronunciations/')&&postgresEnabled())return getPronunciation(user,path.slice('/api/pronunciations/'.length),fail);
  if(path==='/api/classrooms'&&user.role==='teacher')return query('SELECT id,name,visible FROM classrooms WHERE teacher=?',user.id);
  if(path==='/api/courses'){
   if(user.role!=='teacher')fail(403,'Teacher permissions required.');
   return query('SELECT id,title,description,level,lesson FROM teacher_courses WHERE teacher=? ORDER BY created_at DESC,id',user.id);
  }
   if(path==='/api/classroom-rankings')return query(`
   SELECT c.name, c.id AS room, substr(m.uid,1,8) AS alias, COALESCE(SUM(a.xp),0) AS xp
   FROM classrooms c JOIN members viewer ON viewer.room=c.id AND viewer.uid=?
   JOIN members m ON m.room=c.id JOIN users u ON u.id=m.uid AND json_extract(u.profile,'$.leaderboard')=1
   LEFT JOIN activity a ON a.uid=m.uid
   WHERE c.visible=1
   GROUP BY c.id,m.uid ORDER BY c.name,xp DESC
  `,user.id);
  if(path==='/api/parent/children'){if(user.role!=='parent')fail(403,'Parent access required.');return linkedChildren(user.id);}
  if(path==='/api/assignments')return user.role==='student'?studentAssignments(user.id):[];
  if(path==='/api/admin/school'){if(user.role!=='admin')fail(403,'Administrator access required.');if(!postgresEnabled())return null;return adminOverview(user);}
  if(path==='/api/admin'&&user.role==='admin')return postgresEnabled()?query('SELECT email,role FROM users WHERE email IS NOT NULL AND demo=?',!!user.demo):query('SELECT email,role FROM users WHERE email IS NOT NULL');
  fail(404,'Page unavailable.');
 }
 if(req.method!=='POST')fail(405,'Method unavailable.');
 if(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)fail(403,'Cross-site request blocked.');
 if(!req.headers['content-type']?.startsWith('application/json'))fail(415,'JSON required.');
 if(path.startsWith('/api/studio-try/')){
  if(process.env.LUGHA_STUDIO_TRY==='0')fail(404,'Page unavailable.');
  const real=path.replace('/api/studio-try/','/api/studio/');
  return studioTry(real,await bodyOf(req,real==='/api/studio/ocr'?4300000:200000),{limit,orChat,effectiveProfile,key:'try:'+req.socket.remoteAddress});
 }
 const uploading=path==='/api/pronunciations';
 if(uploading&&(!user?.email||user.role!=='teacher'))fail(403,'Teacher permissions required.');
 if(uploading)await limit('pronunciation:'+user.id,6,60000);
 const studioPost=path.startsWith('/api/studio/')||path==='/api/courses/published';
 if(studioPost&&!user)fail(401,'Sign in to continue.');
 if(path==='/api/studio/generate'&&user.role!=='admin')fail(403,'Only administrators can use Course Studio.');
 const body=await bodyOf(req,uploading?2050000:path==='/api/studio/ocr'?4300000:path==='/api/studio/generate'?9000000:path==='/api/studio/revise'?200000:65536);
 if(studioPost)return studio(path,body,user,{limit,orChat,effectiveProfile});
 if(uploading){
  if(!postgresEnabled())fail(503,'Connect Supabase to upload teacher recordings.');
  return uploadPronunciation(user,body,id(),fail);
 }
 if(path==='/api/config')return {googleClientId:googleClientId(),recovery:postgresEnabled()};
 if(path==='/api/google'){
  await limit('auth:'+req.socket.remoteAddress,3000,900000);
  if(!googleClientId())fail(503,'Google sign-in is not set up yet.');
  let who;
  try{who=await verifyGoogleToken(body.credential);}catch(error){fail(401,error.message);}
  if(!googleDomainAllowed(who.email)&&!teacherEmails().has(who.email)&&!adminEmails().has(who.email))fail(403,'Please sign in with your school Google account (@'+googleDomains()[0]+').');
  let account=await one('SELECT * FROM users WHERE email=?',who.email);
  if(account){
   if(account.disabled_at||(account.demo||who.email.endsWith('@lugha.example'))&&!demoAllowed(req.headers.host))fail(403,'This account is unavailable on this deployment.');
  }else{
   if(postgresEnabled())fail(403,'Accounts are created by authorised school administrators.');
   const profile=JSON.stringify({...defaults,...(who.name?{name:who.name}:{})});
   if(user&&!user.email){await run('UPDATE users SET email=?,profile=? WHERE id=?',who.email,profile,user.id);account=await one('SELECT * FROM users WHERE id=?',user.id);}
   else{const uid=id();await run('INSERT INTO users VALUES(?,?,?,?,?)',uid,who.email,null,'student',profile);account=await one('SELECT * FROM users WHERE id=?',uid);}
  }
  if(account.role!=='admin'&&adminEmails().has(who.email)){await run('UPDATE users SET role=?,password=NULL WHERE id=?','admin',account.id);account=await one('SELECT * FROM users WHERE id=?',account.id);}
  else if(account.role==='student'&&teacherEmails().has(who.email)){await run('UPDATE users SET role=?,password=NULL WHERE id=?','teacher',account.id);account=await one('SELECT * FROM users WHERE id=?',account.id);}
  if(user&&user.id!==account.id){const token=/\blugha=([a-f0-9]{48})/.exec(req.headers.cookie)?.[1];if(token)await run('DELETE FROM sessions WHERE token=?',hash(token));}
  await session(res,account.id,true);
  return state(account);
 }
 if(path==='/api/guest'){
  if(user)return state(user);
  await limit('guest:'+req.socket.remoteAddress,3000,3600000);
  const uid=id();
  await run('INSERT INTO users VALUES(?,?,?,?,?)',uid,null,null,'student',JSON.stringify(defaults));
  await session(res,uid);
  return state(await one('SELECT * FROM users WHERE id=?',uid));
 }
 if(path==='/api/recover'){
  if(!postgresEnabled())fail(503,'Password recovery is unavailable on this deployment.');
  await limit('recover:'+req.socket.remoteAddress,100,900000);
  const email=text(body.email,254).toLowerCase();
  if(!/^[^ @]+@[^ @]+\.[^ @]+$/.test(email))fail(400,'Enter your school email address.');
  await limit('recover-email:'+email,3,900000);
  const registered=await one('SELECT demo,disabled_at FROM users WHERE email=?',email);
  if(registered&&!registered.demo&&!registered.disabled_at){
   const result=await supabaseAuth('recover',{data:{email}});
   if(result.status>=500)fail(502,'Password recovery is temporarily unavailable.');
  }
  return {sent:true};
 }
 if(path==='/api/reset'){
  if(!postgresEnabled())fail(503,'Password recovery is unavailable on this deployment.');
  await limit('reset:'+req.socket.remoteAddress,100,900000);
  const token=text(body.token,256), password=body.password;
  if(!/^[a-zA-Z0-9_-]{20,256}$/.test(token)||typeof password!=='string'||password.length<12||password.length>128)fail(400,'Use a valid link and a password of at least 12 characters.');
  const verification=await supabaseAuth('verify',{data:{token_hash:token,type:'recovery'}});
  if(!verification.ok||!verification.data.access_token||!verification.data.user?.id)fail(400,'This recovery link has expired or already been used.');
  const account=await one('SELECT id,demo,disabled_at FROM users WHERE auth_id=?',verification.data.user.id);
  if(!account||account.demo||account.disabled_at)fail(403,'This account cannot be reset.');
  const result=await supabaseAuth('user',{method:'PUT',token:verification.data.access_token,data:{password}});
  if(!result.ok)fail(400,'Supabase could not update that password.');
  await run('DELETE FROM sessions WHERE uid=?',account.id);
  return {reset:true};
 }
 if(path==='/api/login'||path==='/api/register'){
  await limit('auth:'+req.socket.remoteAddress,3000,900000);
  const email=text(body.email,254).toLowerCase(), password=body.password;
  if(!/^[^ @]+@[^ @]+\.[^ @]+$/.test(email)||typeof password!=='string'||password.length<10||password.length>128)fail(400,'Enter a valid email and a password of 10–128 characters.');
  const wrong='wrong:'+req.socket.remoteAddress+':'+email, wrongHere='wrong-address:'+req.socket.remoteAddress;
  if(path.endsWith('login')){await blockGuessing(wrong,10);await blockGuessing(wrongHere,300);}
  const refuse=async()=>{await limit(wrong,1e9,900000);await limit(wrongHere,1e9,900000);fail(401,'The email or password is incorrect.');};
  let account;
  if(postgresEnabled()){
   if(path.endsWith('register'))fail(403,'Accounts are created by authorised school administrators.');
   const identity=await supabaseAuth('token?grant_type=password',{data:{email,password}});
   if(identity.status>=500)fail(502,'The school sign-in service is temporarily unavailable.');
   if(!identity.ok||!identity.data.user?.id)await refuse();
   account=await one('SELECT * FROM users WHERE auth_id=?',identity.data.user.id);
   if(!account||account.disabled_at||(account.demo||email.endsWith('@lugha.example'))&&!demoAllowed(req.headers.host))fail(403,'This account is unavailable on this deployment.');
  }else if(path.endsWith('register')){
   if(teacherEmails().has(email)||adminEmails().has(email))fail(403,'This email signs in with Google.');
   account=await one('SELECT * FROM users WHERE email=?',email);
   if(account)fail(409,'This email already has an account.');
   const uid=user&&!user.email?user.id:id();
   const encoded=passwordHash(password);
   if(user&&!user.email)await run('UPDATE users SET email=?,password=? WHERE id=?',email,encoded,uid);
   else await run('INSERT INTO users VALUES(?,?,?,?,?)',uid,email,encoded,'student',JSON.stringify(defaults));
   account=await one('SELECT * FROM users WHERE id=?',uid);
  }else{
   account=await one('SELECT * FROM users WHERE email=?',email);
   const stored=account?.password||'unregistered:'+Buffer.alloc(64).toString('hex');
   const [salt]=stored.split(':');
   if(!timingSafeEqual(Buffer.from(stored.split(':')[1],'hex'),Buffer.from(passwordHash(password,salt).split(':')[1],'hex'))||!account)await refuse();
  }
  if(path.endsWith('login')&&body.role!==undefined&&body.role!==account.role&&!(body.role==='teacher'&&account.role==='admin'))fail(403,'Use the sign-in option assigned to your account.');
  if(user){const token=/\blugha=([a-f0-9]{48})/.exec(req.headers.cookie)?.[1];if(token)await run('DELETE FROM sessions WHERE token=?',hash(token));}
  await session(res,account.id,body.remember===true);
  return state(account);
 }
 if(!user)fail(401,'Sign in to continue.');
 if(path==='/api/logout'){
  const token=/\blugha=([a-f0-9]{48})/.exec(req.headers.cookie)?.[1];
  await run('DELETE FROM sessions WHERE token=?',hash(token));
  res.setHeader('Set-Cookie','lugha=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0'+((process.env.LUGHA_HTTPS==='1'||process.env.VERCEL)?'; Secure':''));
  return null;
 }
 if(path==='/api/settings/public')return publicSettings();
 if(ADMIN_PATHS.has(path))return adminTools(path,body,user,{fail,limit,passwordHash,id,defaults,gradeList:GRADE_LIST});
 if(path==='/api/ask'){
  if(!user)fail(401,'Start a session first.');
  if(user.role!=='student')fail(403,'The study helper is for students.');
  if(!(await getSettings()).layla)fail(503,'The study helper is switched off by your school.');
  if(!orKeys().length)fail(503,'The study helper needs an AI key on the server.');
  if(user.email===null){await limit('ask-guests',150,3600000);await limit('ask-guest:'+user.id,20,3600000);}
  await limit('ask:'+user.id,12,60000);
  const turns=(Array.isArray(body.history)?body.history:[]).slice(-10).filter(t=>['user','model'].includes(t?.role)&&text(t?.text,600)).map(t=>({role:t.role==='model'?'assistant':'user',content:text(t.text,600)}));
  if(!turns.length||turns.at(-1).role!=='user')fail(400,'Ask a question first.');
  const title=text(body.title,120),context=text(body.context,6000);
  const profile=await effectiveProfile(user),tier=tierFor(profile);
  const mode=body.mode==='practice'?'practice':'help',lvl=['Complete Beginner','Beginner','Intermediate','Advanced'].includes(body.level)?body.level:'Beginner',trackName=body.track==='standard'?'everyday (standard) Arabic':'school Arabic';
  const levelRule={'Complete Beginner':'The learner is a complete beginner: use very simple English, give one new idea at a time, always include transliteration and English, and keep Arabic to short words and phrases.','Beginner':'The learner is a beginner: simple English, short Arabic sentences with English meaning, include transliteration for new words.','Intermediate':'The learner is intermediate: mostly Arabic with short English hints, add transliteration only for hard words.','Advanced':'The learner is advanced: reply mostly in Arabic with brief English only when needed, and explain grammar precisely.'}[lvl];
  const persona='You are Layla, a warm, curious, encouraging owl who helps a learner ('+(profile.grade||'Grade 5')+') with '+trackName+'. Talk like a friendly person in a chat, not a textbook: short turns (under 70 words), natural wording, react to what they just said, and end most replies with one easy follow-up question or a tiny challenge so the conversation keeps going. Never lecture. '+levelRule+' Show Arabic with diacritics. If the learner makes a mistake, praise what was right and gently show the corrected sentence. '+(Number(tier.index)<=1?'Use very simple English. ':'')+'Do not use emoji or markdown headings. Never ask for or repeat personal details. If asked about something unrelated to learning, answer in one friendly line and steer back to Arabic.';
  const practiceRule=mode==='practice'?'\n\nMODE: conversation practice. Role-play a friendly Arabic speaker (a classmate named Salma). Speak mainly in simple Arabic (with diacritics) followed by the English meaning in brackets, ask ONE short question at a time about everyday topics (greetings, family, food, school, hobbies), wait for the learner to answer, then correct gently and continue. Keep each turn to 1-2 short Arabic sentences.':'';
  const source=title?'\n\nThe learner is currently studying "'+title+'". Course material (use it first when relevant):\n'+context:'';
  const system=persona+source+practiceRule+'\n\nAfter your reply add a final line starting with SUGGEST: followed by three short things the learner could say or ask next, separated by | (each under 8 words, in English or simple Arabic). Do not mention this line.';
  const raw=await orChat([{role:'system',content:system},...turns],{max:600});
  const m=String(raw).match(/\n?\s*SUGGEST:\s*(.+)$/im),suggest=m?m[1].split('|').map(x=>text(x,60)).filter(Boolean).slice(0,3):[];
  return {reply:text(String(raw).replace(/\n?\s*SUGGEST:[\s\S]*$/i,'').trim(),1800),suggest};
 }
 if(path==='/api/image'){
  /* Topic pictures, safe by design: nothing is shown unless an AI reviewer has LOOKED at the exact picture and approved it.
     Fails closed: any doubt, error or missing AI key means no picture. Decisions are remembered, so each word is judged once. */
  if(process.env.LUGHA_WEB_IMAGES==='0'||!orKeys().length||!(await getSettings()).pictures)return {data:null};
  await limit('img:'+req.socket.remoteAddress,900,60000);
  const q=text(body.q,50).replace(/\([^)]*\)/g,' ').replace(/[^\p{L}\s'-]/gu,' ').replace(/\s+/g,' ').trim();
  const topic=text(body.topic,80).replace(/[^\p{L}\p{N}\s'-]/gu,' ').trim();
  if(!q||!/^[\p{Script=Latin}\s'-]+$/u.test(q))return {data:null};
  if(/\b(hunger|hungry|starv\w*|death|die|died|dead|kill\w*|war|wars|blind|deaf|disab\w*|sick|ill|illness|pain|blood|accident|crash|police|fire|gun|weapon\w*|alcohol|drug\w*|smok\w*|bomb\w*|prison|jail|slave\w*|fight\w*)\b/i.test(q))return {data:null};
  const cache=globalThis.__lughaVetted??=new Map(),key=q.toLowerCase();
  if(cache.has(key))return cache.get(key);
  await limit('img-new',250,3600000);
  const out=await vetPicture(q,topic);
  if(out.settled){if(cache.size>=600)cache.delete(cache.keys().next().value);cache.set(key,out.result);}
  return out.result;
 }
 if(path==='/api/tts'){
  if(!user)fail(401,'Sign in or continue as a guest first.');
  const phrase=text(body.text,200);
  const lang=body.lang==='en'?'en':'ar';
  if(!phrase||(lang==='ar'?!/[\u0600-\u06FF]/.test(phrase):!/^[\p{L}\p{N}\s.,'’“”"!?():;\-–—×&]+$/u.test(phrase)||!/[A-Za-z]/.test(phrase)))fail(400,lang==='ar'?'Send Arabic text to read aloud.':'Send English text to read aloud.');
  await limit('tts:'+user.id,60,60000);
  const cacheKey=lang+':'+phrase;
  let audio=ttsCache.get(cacheKey);
  if(!audio){
   let upstream;
   try{
    upstream=await fetch('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl='+lang+'&q='+encodeURIComponent(phrase),{headers:{'User-Agent':'Mozilla/5.0 (compatible; LUGHA)'},signal:AbortSignal.timeout(8000)});
   }catch{fail(502,'Arabic audio is unavailable right now.');}
   if(!upstream.ok||!(upstream.headers.get('content-type')||'').startsWith('audio'))fail(502,'Arabic audio is unavailable right now.');
   audio=Buffer.from(await upstream.arrayBuffer());
   if(ttsCache.size>=300)ttsCache.delete(ttsCache.keys().next().value);
   ttsCache.set(cacheKey,audio);
  }
  return new Response(audio,{headers:{'Content-Type':'audio/mpeg','Cache-Control':'private, max-age=86400'}});
 }
 if(path==='/api/settings'){
  await run('UPDATE users SET profile=? WHERE id=?',JSON.stringify(settings(body,JSON.parse(user.profile),user.email===null)),user.id);
  return state(await one('SELECT * FROM users WHERE id=?',user.id));
 }
 if(path==='/api/study'){
  const lesson=(await curriculum()).find(x=>x.id===body.lesson);
  if(!lesson||!(await openWorld(user.id,lesson.world)))fail(403,'This lesson is locked.');
  await run('INSERT INTO study VALUES(?,?,?) ON CONFLICT(uid,lesson) DO UPDATE SET at=excluded.at',user.id,lesson.id,new Date().toISOString());
  return state(user);
 }
 if(path==='/api/video-progress'){
  const lesson=(await curriculum()).find(item=>item.id===body.lesson);
  if(!lesson||!(await openWorld(user.id,lesson.world)))fail(403,'This lesson is locked.');
  if(!Number.isInteger(body.slide)||body.slide<0||body.slide>=lesson.items.length)fail(400,'Choose a valid slide.');
  return transact(async()=>{
   const previous=await one('SELECT visited,completed_at FROM lesson_viewing WHERE uid=? AND lesson=?',user.id,lesson.id);
   const visited=[...new Set([...(previous?JSON.parse(previous.visited):[]).filter(index=>index<lesson.items.length),body.slide])];
   const completed=previous?.completed_at||(visited.length===lesson.items.length?new Date().toISOString():null);
   const entry={lesson:lesson.id,slide:body.slide,visited:JSON.stringify(visited),completed_at:completed};
   await run('INSERT INTO lesson_viewing VALUES(?,?,?,?,?) ON CONFLICT(uid,lesson) DO UPDATE SET slide=excluded.slide,visited=excluded.visited,completed_at=excluded.completed_at',user.id,entry.lesson,entry.slide,entry.visited,entry.completed_at);
   return entry;
  });
 }
 if(path==='/api/arcade/start'){
  await limit('arcade-start:'+user.id,35,60000);
  const profile=await effectiveProfile(user);
  if(body.assignment!==undefined){
   if(user.role!=='student'||typeof body.assignment!=='string')fail(403,'Use a student account to open classroom assignments.');
   return transact(async()=>{
    const assignment=await one(`SELECT a.id,a.lesson,q.questions FROM assignments a
     JOIN classroom_arcade q ON q.assignment=a.id JOIN members m ON m.room=a.room
     WHERE a.id=? AND m.uid=?`,body.assignment,user.id);
    if(!assignment||assignment.lesson!=='arcade/'+body.game)fail(404,'This assignment is unavailable.');
    const result=await arcade.start(user,{game:body.game,difficulty:body.difficulty,assist:profile.schoolAssist||body.assist===true,assignedQuestions:JSON.parse(assignment.questions)});
    await run('INSERT INTO classroom_arcade_runs(run_id,assignment) VALUES(?,?)',result.id,assignment.id);
    return result;
   });
  }
  if(body.lesson!==undefined){
   const lesson=(await curriculum()).find(x=>x.id===body.lesson);
   if(!lesson||!(await openWorld(user.id,lesson.world)))fail(403,'This lesson is locked.');
   return transact(async()=>{
    const result=await arcade.start(user,{...body,world:lesson.world,items:lesson.items,assist:profile.schoolAssist||body.assist===true});
    await run('INSERT INTO learning_journeys(run_id,uid,lesson) VALUES(?,?,?)',result.id,user.id,lesson.id);
    return result;
   });
  }
  return arcade.start(user,{game:body.game,difficulty:body.difficulty,world:body.world,assist:profile.schoolAssist||body.assist===true});
 }
 if(path==='/api/arcade/move'){
  await limit('arcade-move:'+user.id,180,60000);
  const result=await arcade.move(user,body);
  return result.done?{...result,state:await state(user)}:result;
 }
 if(path==='/api/attempt'){
  await limit('round:'+user.id,120,60000);
  const kind=text(body.kind,20),target=text(body.target,60);
  const questions=await makeQuestions(kind,target,user,body.difficulty,body.visual===true);
  if(!questions.length)fail(400,'There are no questions for this activity.');
  const attempt=id();
  await run('INSERT INTO attempts(id,uid,kind,target,questions) VALUES(?,?,?,?,?)',attempt,user.id,kind,target,JSON.stringify(questions));
  return {id:attempt,total:questions.length,position:0,next:expose(questions[0])};
 }
 if(path==='/api/answer'){
  await limit('answer:'+user.id,180,60000);
  return submit(user,body);
 }
 if(path==='/api/adventure/complete'){
  if(!user)fail(401,'Sign in or continue as a guest first.');
  await limit('adventure:'+user.id,20,60000);
  const level=body.level;
  if(!Number.isInteger(level)||level<0||level>=WORLD_COUNT)fail(400,'Unknown adventure level.');
  const stars=Math.min(3,Math.max(1,Number.parseInt(body.stars,10)||1)),gems=Math.min(40,Math.max(0,Number.parseInt(body.gems,10)||0));
  // one reward per level per day; it counts as a learning activity for the streak
  const earned=await award(user.id,'adventure:'+level+':'+today(),'arcade','adventure:'+level,30+15*stars,Math.min(10,Math.floor(gems/4)),stars*33);
  return {earned,state:await state(await one('SELECT * FROM users WHERE id=?',user.id))};
 }
 if(path.startsWith('/api/friends/')||path==='/api/streak/freeze'){
  if(user?.role!=='student'||!user.email)fail(403,'Sign in as a student to use this.');
  await limit('social:'+user.id,30,60000);
  if(path==='/api/streak/freeze')return transact(async()=>{
   const current=await state(user);
   if(current.freezes>=MAX_FREEZES)fail(400,'You already have the maximum number of streak freezes.');
   if(current.gems<FREEZE_COST)fail(400,'You need '+FREEZE_COST+' gems to buy a streak freeze.');
   await award(user.id,'freeze:'+id(),'freeze','streak',0,-FREEZE_COST);
   return state(await one('SELECT * FROM users WHERE id=?',user.id));
  });
  if(path==='/api/friends/search'){await limit('search:'+user.id,40,60000);return searchStudents(user,body.q,{streakKinds},fail);}
  if(path==='/api/friends/add')await addFriend(user,body.code,fail);
  else if(path==='/api/friends/request')await sendFriendRequest(user,body.friend,fail);
  else if(path==='/api/friends/accept')await respondFriendRequest(user,body.friend,true,fail);
  else if(path==='/api/friends/decline')await respondFriendRequest(user,body.friend,false,fail);
  else if(path==='/api/friends/cancel')await cancelFriendRequest(user,body.friend,fail);
  else if(path==='/api/friends/remove')await removeFriend(user,body.friend,fail);
  else if(path==='/api/friends/nudge')await nudgeFriend(user,body.friend,fail);
  else fail(404,'Page unavailable.');
  return friendsSummary(user,{streakKinds});
 }
 if(path==='/api/shop')return transact(async()=>{
  const item=body.item;
  if(!Number.isInteger(item)||!cosmetics[item])fail(404,'Item unavailable.');
  if(!(await one('SELECT 1 FROM inventory WHERE uid=? AND item=?',user.id,item))){
   if((await state(user)).gems<cosmetics[item][1])fail(400,'You need more gems to unlock this item.');
   await award(user.id,'shop:'+item,'shop',String(item),0,-cosmetics[item][1]);
   await run('INSERT INTO inventory VALUES(?,?)',user.id,item);
  }
  await run('UPDATE users SET profile=? WHERE id=?',JSON.stringify({...JSON.parse(user.profile),equipped:item}),user.id);
  return state(await one('SELECT * FROM users WHERE id=?',user.id));
 });
 if(path==='/api/tutor'){
  if(!process.env.GEMINI_API_KEY&&!orKeys().length)fail(503,'Layla needs an OpenRouter or Gemini key. Guided Practice is available now.');
  if(!user)fail(401,'Start a session first.');
  if(user.role!=='student')fail(403,'Sign in as a student to use Layla.');
  /* Guests (and demo accounts) may use the side chatbot only, with tight limits so strangers cannot run up the bill. */
  if(user.email===null){
   if(body.assistant!=='smartarabic')fail(403,'Sign in as a student to use Layla.');
   await limit('ai-guests',150,3600000);
   await limit('ai-guest:'+user.id,15,3600000);
  }
  await limit('ai:'+user.id,8,60000);
  const history=Array.isArray(body.history)?body.history.slice(-10):[];
  const contents=history.filter(turn=>['user','model'].includes(turn?.role)&&text(turn?.text,600)).map(turn=>({role:turn.role,parts:[{text:text(turn.text,600)}]}));
  if(contents.at(-1)?.role!=='user')fail(400,'Send a message first.');
  const profile=await effectiveProfile(user), model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
  if(!/^[\w.-]+$/.test(model))fail(503,'The tutor model is configured incorrectly.');
  const smartArabic=body.assistant==='smartarabic';
  const instruction='You are '+(smartArabic?'SmartArabic':'Layla')+', an age-appropriate Modern Standard Arabic tutor. Only discuss learning Arabic. Never ask for identifying information or repeat sensitive information. Explain gently in short steps, one question at a time. Always answer in BOTH English and Arabic: write the English explanation in reply, and always fill arabic with the Arabic version (with diacritics), plus transliteration and translation. Include diacritics in Arabic and plain English explanations. Proficiency: '+profile.level+'. '+(profile.simplified?'Use plain words and one instruction per reply. ':'Use short, friendly explanations. ')+(smartArabic?'Use original examples. Do not provide answers or hints to active LUGHA games or quizzes. You may also tell students where things are in LUGHA, briefly and kindly. Where things are in LUGHA: Learn = the lesson path; Teachings = the school’s own lessons by grade; Call a Friend = a live voice conversation with a character; Adventure = 30 platform worlds; AI Tutor = guided conversation with Layla; Writing Lab = letter tracing; Friends & League = friends, streaks and the weekly league; My Progress = XP and achievements; Settings = text size, contrast and motion. For ordinary chat or greetings, reply warmly and bring it back to Arabic.':'Offer a short written example. Scenario: '+(tutorTopics[Number(body.topic)]?.title||scenes[Number(body.scene)]?.[0]||scenes[0][0])+'.');
  let response;
  if(orKeys().length){
   const orModel=process.env.OPENROUTER_MODEL||'anthropic/claude-haiku-5.5';
   if(!/^[\w.:\/-]+$/.test(orModel))fail(503,'The tutor model is configured incorrectly.');
   let r;
   try{
    r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+orKey()},signal:AbortSignal.timeout(30000),body:JSON.stringify({model:orModel,max_tokens:900,reasoning:{enabled:false},response_format:{type:'json_object'},messages:[{role:'system',content:instruction+' Respond ONLY with a JSON object with keys: reply (string, English explanation), arabic (string, REQUIRED, Arabic with diacritics), transliteration (string, REQUIRED), translation (string, REQUIRED).'},...contents.map(c=>({role:c.role==='model'?'assistant':'user',content:c.parts[0].text}))]})});
   }catch{fail(502,'Layla could not connect. Guided Practice is still available.');}
   if(!r.ok)fail(502,r.status===429?'Layla has reached its service quota. Try again later.':'Layla is unavailable. Check the server model and key.');
   const orReply=(await r.json()).choices?.[0]?.message?.content;
   if(!orReply)fail(502,'Layla could not respond to that message. Try a different Arabic question.');
   response={ok:true,json:async()=>({candidates:[{content:{parts:[{text:orReply}]}}]})};
  }
  if(!response)try{
   response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},signal:AbortSignal.timeout(20000),body:JSON.stringify({contents,systemInstruction:{parts:[{text:instruction}]},generationConfig:{maxOutputTokens:650,responseMimeType:'application/json',responseSchema:{type:'OBJECT',properties:{reply:{type:'STRING'},arabic:{type:'STRING'},transliteration:{type:'STRING'},translation:{type:'STRING'}},required:['reply']}}})});
  }catch{fail(502,'Layla could not connect. Guided Practice is still available.');}
  if(!response.ok)fail(502,response.status===429?'Layla has reached its service quota. Try again later.':'Layla is unavailable. Check the server model and key.');
  const payload=await response.json();
  const reply=payload.candidates?.[0]?.content?.parts?.filter(x=>!x.thought).map(x=>x.text).join(' ');
  if(!reply)fail(502,'Layla could not respond to that message. Try a different Arabic question.');
  let card;
  try{card=JSON.parse(reply);}catch{fail(502,'Layla returned an unreadable response. Please try again.');}
  if(!text(card?.reply,1000))fail(502,'Layla returned an empty response.');
  return {reply:text(card.reply,1000),arabic:text(card.arabic,400),transliteration:text(card.transliteration,400),translation:text(card.translation,400)};
 }
 if(path==='/api/call'){
  if(!user)fail(401,'Sign in or continue as a guest first.');
  if(user.role!=='student'||user.email===null)fail(403,'Sign in as a student to make a call.');
  const scene=sceneById(text(body.scene,20)),who=characterById(text(body.character,20));
  const turns=(Array.isArray(body.history)?body.history:[]).slice(-12).filter(t=>['user','model'].includes(t?.role)&&text(t?.text,500)).map(t=>({role:t.role,text:text(t.text,500)}));
  if(!turns.length)return {reply:scene.open.ar,transliteration:scene.open.tr,translation:scene.open.en,tip:'',suggestions:scene.hints,mood:'happy'};
  if(turns.at(-1).role!=='user')fail(400,'Say something first.');
  const convo=turns[0].role==='model'?[{role:'user',text:'(The call just connected.)'},...turns]:turns;
  if(!orKeys().length&&!process.env.GEMINI_API_KEY)fail(503,'Calls need an OpenRouter or Gemini key on the server.');
  await limit('call:'+user.id,14,60000);
  const profile=await effectiveProfile(user),tier=tierFor(profile);
  const level=['Use only 2 to 4 very simple words per sentence (single words and short greetings).','Use short, simple sentences with common words.','Use simple everyday sentences.','Use natural everyday sentences; present, past and simple future are fine.'][Math.min(3,Number(tier.index)||0)];
  const system='You are '+who.name+', a '+who.style+' character in the LUGHA Arabic learning app, on a friendly live voice call with a school student ('+(profile.grade||'Grade 5')+'). Scene: '+scene.title+' - the student and you '+scene.goal+'. Speak Modern Standard Arabic with full diacritics. '+level+' Keep every reply to 1 or 2 short sentences and end with ONE easy question so the student keeps talking. The student may answer in Arabic or in English, and speech recognition may mishear, so be forgiving and guess what they meant. If they used English, answer in Arabic and put the Arabic they could say into suggestions. Always check the latest Arabic the student said for grammar or word mistakes (for example a verb that does not match the pronoun). If there is one, set tip to a short, kind English correction that shows the right Arabic (for example: say X instead of Y); if it is correct, tip is an empty string. Always write the reply with full diacritics. Stay in the scene and in character; if asked about anything unrelated to learning Arabic in this scene, kindly steer back. Never ask for or repeat personal details (surname, address, school name, phone number, photos). Respond ONLY with a JSON object with keys: reply (Arabic, spoken aloud), transliteration (Latin letters), translation (English), tip (string), suggestions (array of up to 3 objects {ar,tr,en}: short things the student could say next), mood (one of happy, idle, sad).';
  let raw;
  try{
   if(orKeys().length){
    const models=[process.env.OPENROUTER_CALL_MODEL||'anthropic/claude-haiku-5.5',process.env.OPENROUTER_MODEL||'google/gemini-2.5-flash-lite'];
    if(models.some(m=>!/^[\w.:\/~-]+$/.test(m)))fail(503,'The call model is configured incorrectly.');
    let r;
    for(const orModel of models){
     r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+orKey()},signal:AbortSignal.timeout(25000),body:JSON.stringify({model:orModel,max_tokens:900,reasoning:{enabled:false},response_format:{type:'json_object'},messages:[{role:'system',content:system},...convo.map((t,n)=>({role:t.role==='model'?'assistant':'user',content:n===convo.length-1?'The student just said: "'+t.text+'". Respond to exactly this, in character, as the JSON object.':t.text}))]})});
     if(r.ok||r.status===429)break;
    }
    if(!r.ok)fail(502,r.status===429?'The call line is busy. Try again in a moment.':'The call could not connect. Check the server model and key.');
    raw=(await r.json()).choices?.[0]?.message?.content;
   }else{
    const model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
    if(!/^[\w.-]+$/.test(model))fail(503,'The call model is configured incorrectly.');
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},signal:AbortSignal.timeout(25000),body:JSON.stringify({systemInstruction:{parts:[{text:system}]},contents:convo.map(t=>({role:t.role,parts:[{text:t.text}]})),generationConfig:{responseMimeType:'application/json',maxOutputTokens:700}})});
    if(!r.ok)fail(502,r.status===429?'The call line is busy. Try again in a moment.':'The call could not connect. Check the server model and key.');
    raw=(await r.json()).candidates?.[0]?.content?.parts?.filter(x=>!x.thought).map(x=>x.text).join(' ');
   }
  }catch(error){if(error?.status)throw error;fail(502,'The call dropped. Check your connection and try again.');}
  let card;
  try{card=JSON.parse(String(raw||'').replace(/^```(?:json)?|```$/g,'').trim());}catch{fail(502,'The call was unclear. Please say that again.');}
  if(!text(card?.reply,400))fail(502,'The call was unclear. Please say that again.');
  const suggestions=(Array.isArray(card.suggestions)?card.suggestions:[]).slice(0,3).map(x=>({ar:text(x?.ar,80),tr:text(x?.tr,100),en:text(x?.en,100)})).filter(x=>x.ar);
  return {reply:text(card.reply,400),transliteration:text(card.transliteration,400),translation:text(card.translation,400),tip:text(card.tip,240),suggestions,mood:['happy','idle','sad'].includes(card.mood)?card.mood:'happy'};
 }
 if(path==='/api/teaching/complete'){
  if(user?.role!=='student')fail(403,'Sign in as a student to save your progress.');
  await limit('teach-done:'+user.id,20,60000);
  const lesson=text(body.id,40),total=Math.min(40,Math.max(1,Number.parseInt(body.total,10)||1)),right=Math.min(total,Math.max(0,Number.parseInt(body.correct,10)||0));
  if(!teachingIds.includes(lesson))fail(404,'Unknown teaching.');
  const earned=await award(user.id,'teach:'+lesson+':'+today(),'arcade','teach:'+lesson,25+Math.min(30,right*3),Math.min(5,Math.floor(right/3)),Math.round(100*right/total));
  return {earned,state:await state(await one('SELECT * FROM users WHERE id=?',user.id))};
 }
 if(path==='/api/reward'){
  /* Small, capped XP for mini-games, conversation practice, the placement test and badges. Each key pays once. */
  if(user?.role!=='student')fail(403,'Sign in as a student to save rewards.');
  await limit('reward:'+user.id,40,60000);
  const kind=text(body.kind,12),target=text(body.target,60).replace(/[^a-z0-9:_-]/gi,'').slice(0,50);
  if(!['game','talk','placement','badge','topic','quiz'].includes(kind)||!target)fail(400,'Unknown reward.');
  const stars=Math.min(3,Math.max(0,Number.parseInt(body.stars,10)||0));
  const course=target.split(':')[0];
  const gameOk=kind==='game'&&GAME_KINDS.some(k=>target.endsWith('-'+k)&&teachingIds.includes(target.slice(0,-k.length-1)));
  const topicOk=kind==='topic'&&teachingIds.includes(course)&&/^[0-9]{1,2}$/.test(target.split(':')[1]||'');
  const valid={game:gameOk,talk:teachingIds.includes(target),placement:target==='placement',badge:BADGE_IDS.includes(target),topic:topicOk,quiz:teachingIds.includes(target)}[kind];
  if(!valid)fail(400,'Unknown reward.');
  const pct=Math.min(100,Math.max(0,Number.parseInt(body.pct,10)||0));
  const rule={game:[4+stars*4,0,'game:'+target+':'+today()],talk:[15,1,'talk:'+target+':'+today()],placement:[30,2,'placement'],badge:[20,2,'badge:'+target],topic:[8,0,'topic:'+target],quiz:[3+Math.round(pct/10),0,'quiz:'+target+':'+today()]}[kind];
  // "today" is the school day in the UAE, so compare days rather than UTC timestamps
  const recent=await query("SELECT xp,at FROM activity WHERE uid=? AND kind='arcade' AND (key LIKE 'game:%' OR key LIKE 'talk:%' OR key LIKE 'quiz:%' OR key LIKE 'topic:%') AND at>=?",user.id,today(-1));
  const paidToday=recent.filter(x=>dayOf(x.at)===today()).reduce((sum,x)=>sum+x.xp,0);
  if(Number(paidToday)+rule[0]>REWARD_DAILY_CAP&&['game','talk','quiz','topic'].includes(kind))return {earned:false,xp:0,capped:true,state:await state(await one('SELECT * FROM users WHERE id=?',user.id))};
  const earned=await award(user.id,rule[2],'arcade',kind+':'+target,rule[0],rule[1],null);
  return {earned,xp:earned?rule[0]:0,state:await state(await one('SELECT * FROM users WHERE id=?',user.id))};
 }
 if(path==='/api/call/complete'){
  if(user?.role!=='student'||!user.email)fail(403,'Sign in as a student to make a call.');
  await limit('call-done:'+user.id,10,60000);
  const scene=sceneById(text(body.scene,20)),spoken=Math.min(20,Math.max(0,Number.parseInt(body.turns,10)||0));
  const current=await state(await one('SELECT * FROM users WHERE id=?',user.id));
  if(spoken<3)return {earned:false,state:current};
  const earned=await award(user.id,'call:'+scene.id+':'+today(),'arcade','call:'+scene.id,20+Math.min(20,spoken*2),Math.min(5,Math.floor(spoken/2)),null);
  return {earned,state:await state(await one('SELECT * FROM users WHERE id=?',user.id))};
 }
 if(path==='/api/join'){
  const room=await one('SELECT id FROM classrooms WHERE id=?',text(body.code,20).toUpperCase());
  if(!room||user.role!=='student'||!user.email)fail(400,'Use a student account and a valid classroom code.');
  await run('INSERT OR IGNORE INTO members VALUES(?,?)',room.id,user.id);
  return {joined:true};
 }
 if(path==='/api/courses'){
  if(user.role!=='teacher')fail(403,'Teacher permissions required.');
  const title=text(body.title,100),description=text(body.description,600),level=text(body.level,20),lesson=text(body.lesson,60)||null;
  if(!title||!['Beginner','Intermediate','Advanced'].includes(level)||(lesson&&!(await one('SELECT id FROM content WHERE id=?',lesson))))fail(400,'Enter a course title, level and valid starter lesson.');
  const course={id:id(),title,description,level,lesson};
  await run('INSERT INTO teacher_courses VALUES(?,?,?,?,?,?,?)',course.id,user.id,title,description,level,lesson,new Date().toISOString());
  return course;
 }
 if(path.startsWith('/api/classroom')){
  if(user.role!=='teacher')fail(403,'Teacher permissions required.');
  if(path==='/api/classroom/create'){
   const name=text(body.name,60);
   if(!name)fail(400,'Enter a classroom name.');
   const code=randomBytes(6).toString('hex').toUpperCase();
   await run('INSERT INTO classrooms VALUES(?,?,?,0)',code,user.id,name);
   return {code};
  }
  const room=await teacherRoom(user.id,text(body.room,20));
  if(path==='/api/classroom/arcade'){
   const title=text(body.title,80), game=text(body.game,24);
   if(!title||!Object.hasOwn(cabinets,game)||typeof body.questions!=='string')fail(400,'Enter a title, game and questions.');
   const rows=body.questions.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
   if(rows.length<1||rows.length>16)fail(400,'Enter between 1 and 16 questions.');
   const questions=rows.map(line=>{
    const [prompt,answer,...alternatives]=line.split('|').map(value=>text(value,100));
    const options=[answer,...alternatives];
    if(!prompt||options.length<3||options.length>(game==='dash'?3:4)||options.some(value=>!value)||new Set(options).size!==options.length)fail(400,game==='dash'?'Desert Dash needs a prompt, a correct answer and exactly two different alternatives.':'Each row needs a prompt, a correct answer and two or three different alternatives.');
    for(let index=options.length-1;index>0;index--){
     const other=randomInt(index+1);
     [options[index],options[other]]=[options[other],options[index]];
    }
    return {prompt,answer,options,item:answer};
   });
   return transact(async()=>{
    const assignment=id();
    await run('INSERT INTO assignments VALUES(?,?,?,?)',assignment,room.id,'arcade/'+game,title);
    await run('INSERT INTO classroom_arcade VALUES(?,?)',assignment,JSON.stringify(questions));
    return {saved:true,id:assignment};
   });
  }
  if(path==='/api/classroom/assign'){
   if(typeof body.lesson!=='string'||!((await curriculum()).some(x=>x.id===body.lesson)||body.lesson.startsWith('videos/')&&(await curriculum()).some(x=>x.id===body.lesson.slice(7))||body.lesson.startsWith('arcade/')&&Object.hasOwn(cabinets,body.lesson.slice(7))))fail(400,'Choose a lesson or arcade mission.');
   await run('INSERT INTO assignments VALUES(?,?,?,?)',id(),room.id,body.lesson,text(body.title,80)||'Lesson assignment');
   return {saved:true};
  }
  if(path==='/api/classroom/learning')return classLearning(room.id);
  if(path==='/api/classroom/progress')return classProgress(room.id);
  if(path==='/api/classroom/student')return studentActivity(room.id,text(body.uid,64));
  if(path==='/api/classroom/assignments'){
   return query(`
    SELECT a.id,a.title,a.lesson,COUNT(m.uid) AS assigned,COUNT(CASE WHEN EXISTS(
      SELECT 1 FROM classroom_arcade_runs car JOIN arcade_runs r ON r.id=car.run_id
      WHERE car.assignment=a.id AND r.uid=m.uid AND car.completed_at IS NOT NULL
    ) OR (NOT EXISTS(SELECT 1 FROM classroom_arcade ca WHERE ca.assignment=a.id) AND EXISTS(
      SELECT 1 FROM activity e WHERE e.uid=m.uid AND (
       (a.lesson LIKE 'arcade/%' AND e.kind='arcade' AND e.target=substr(a.lesson,8)) OR
       (a.lesson LIKE 'videos/%' AND e.kind='video' AND e.target=substr(a.lesson,8)) OR
       (e.kind='lesson' AND e.target=a.lesson)
      )
    )) THEN 1 END) AS completed
    FROM assignments a LEFT JOIN members m ON a.room=m.room WHERE a.room=? GROUP BY a.id
   `,room.id);
  }
  if(path==='/api/classroom/visibility'){
   await run('UPDATE classrooms SET visible=? WHERE id=?',+!!body.visible,room.id);
   return {saved:true};
  }
  return query(`SELECT substr(m.uid,1,8) AS alias, COALESCE(SUM(a.xp),0) AS xp, COUNT(CASE WHEN a.kind='lesson' THEN 1 END) AS lessons FROM members m LEFT JOIN activity a ON a.uid=m.uid WHERE room=? GROUP BY m.uid ORDER BY xp DESC`,room.id);
 }
 if(path==='/api/admin/school'){
  if(user.role!=='admin')fail(403,'Administrator access required.');
  if(!postgresEnabled())fail(503,'Connect Supabase to manage school accounts.');
  return manageSchool(user,body,defaults,fail);
 }
 if(path==='/api/admin/grade'){
  if(user.role!=='admin')fail(403,'Administrator permissions required.');
  const email=text(body.email,254).toLowerCase();
  if(!GRADE_LIST.includes(body.grade))fail(400,'Choose a grade from KG to Grade 12.');
  const target=email?await one('SELECT * FROM users WHERE email=? AND role=?',email,'student'):null;
  if(!target)fail(404,'No student account has that email.');
  await run('UPDATE users SET profile=? WHERE id=?',JSON.stringify({...JSON.parse(target.profile),grade:body.grade}),target.id);
  await run('INSERT INTO admin_log(at,admin,action,target) VALUES(?,?,?,?)',new Date().toISOString(),user.email||user.id,'set grade to '+body.grade,email).catch(()=>{});
  return {saved:true};
 }
 if(path==='/api/admin/lesson'){
  if(user.role!=='admin')fail(403,'Administrator permissions required.');
  const lesson=body.lesson;
  if(!lesson||!/^l[\da-f]{1,25}$/.test(lesson.id)||!Number.isInteger(lesson.world)||!worlds[lesson.world]||!text(lesson.title)||!Array.isArray(lesson.items)||lesson.items.length<2||lesson.items.length>24)fail(400,'Enter a valid lesson with 2–24 items.');
  const items=lesson.items.map((x,i)=>({id:'w'+lesson.id.slice(1)+'-'+i,ar:text(x?.ar,250),en:text(x?.en,250),say:text(x?.say,250)}));
  if(items.some(x=>!x.ar||!x.en||!x.say))fail(400,'Each item needs Arabic, meaning and transliteration.');
  await run('INSERT INTO content VALUES(?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data',lesson.id,JSON.stringify({id:lesson.id,title:text(lesson.title),world:lesson.world,items}));
  return curriculum();
 }
 fail(404,'Page unavailable.');
}
const arcade=arcadeService({
 run,one,query,transact,fail,award,id,randomInt,day:today,
 async questions(user,level,world,game,items){
  const list=await curriculum();
  const profile=JSON.parse(user.profile);
  const proficiency=['Complete Beginner','Beginner','Intermediate','Advanced'].indexOf(profile.level);
  const recent=new Set((await query('SELECT lesson FROM study WHERE uid=? ORDER BY at DESC LIMIT 8',user.id)).map(x=>x.lesson));
  const review=new Set((await query('SELECT word FROM mastery WHERE uid=? AND (misses>0 OR due<=?) ORDER BY misses DESC,due LIMIT 20',user.id,Date.now())).map(x=>x.word));
  const gamesWorld=game==='cross'?6:game==='invaders'&&level>1?3:null;
  const valid=Number.isInteger(world)&&worlds[world]?world:gamesWorld;
  const themed=valid===null?list.filter(x=>x.world<=Math.min(7,2+proficiency+level)):list.filter(x=>x.world===valid);
  const pool=items||themed.flatMap(x=>x.items);
  const favoured=items?[]:themed.flatMap(x=>x.items.filter(w=>recent.has(x.id)||review.has(w.id)));
  const sample=[...new Map([...shuffle(favoured).slice(0,2),...shuffle(pool)].map(w=>[w.id,w])).values()].slice(0,level>=2?6:5);
  return sample.map(w=>question(w,pool,'arabic',level===0||game==='dash'?3:4));
 },
 async studyWord(uid,word,correct){
  const old=await one('SELECT hits,misses FROM mastery WHERE uid=? AND word=?',uid,word);
  const hits=correct?(old?.hits||0)+1:Math.max(0,(old?.hits||0)-1);
  await run('INSERT INTO mastery VALUES(?,?,?,?,?) ON CONFLICT(uid,word) DO UPDATE SET hits=excluded.hits,misses=excluded.misses,due=excluded.due',uid,word,hits,(old?.misses||0)+Number(!correct),Date.now()+(correct?Math.min(30,2**(hits-1)):0)*86400000);
 }
});

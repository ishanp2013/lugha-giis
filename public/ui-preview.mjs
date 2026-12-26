import { lessons } from './content.mjs';
import { cabinets, difficulty, replayArcade } from './arcade-engine.mjs';
import { levelNumber, xpForLevel } from './levels.mjs';

const previewState={
 profile:{name:'Explorer',level:'Complete Beginner',goal:'Everyday Arabic',mode:'Normal',minutes:10,theme:'Light',avatar:'🦊',english:100,arabic:100,spacing:1.55,speed:.85,motion:false,audioInstructions:false,sound:false,onboarded:true,equipped:-1,leaderboard:false},
 role:'student',guest:true,ai:false,xp:0,gems:0,level:0,base:0,next:50,streak:0,longest:0,
 daily:false,dailyCount:0,weeklyCount:0,days:[],mastery:[],activity:[],completed:[],bosses:[],
 achievements:[],inventory:[],study:[],arcadeBests:[],
 frozenDays:[],freezes:0,freezeCost:50,maxFreezes:2,atRisk:false,todayXp:0,weekXp:0,dailyGoal:20,friendRequests:0
};
const mix=list=>list.map(value=>({value,order:Math.random()})).sort((a,b)=>a.order-b.order).map(x=>x.value);
const publicQuestion=({answer,...question})=>question;

export function createPreview(demo,role='student'){
 const current=structuredClone(previewState);
 const lessonRuns=new Map();
 const paidRewards=new Set();
 const exposeQuestion=({answer,explanation,...question})=>question;
 const addXp=(xp,gems=0)=>{current.xp+=xp;current.gems+=gems;current.level=levelNumber(current.xp)-1;current.base=xpForLevel(current.level+1);current.next=xpForLevel(current.level+2);current.todayXp+=xp;current.weekXp+=xp;const day=current.today;current.days=[...new Set([...current.days,day])];current.streak=Math.max(current.streak,1);current.longest=Math.max(current.longest,current.streak);};
 current.today=new Date().toLocaleDateString('en-CA');
 if(demo){
  Object.assign(current,{demo:true,guest:false,role});
  if(role==='student'){current.profile.grade='Grade 5';current.profile.gradeLocked=true;}   // like a school account: the grade is fixed
  current.profile.name=role==='student'?'Aarav Sudhir':'Demo '+role[0].toUpperCase()+role.slice(1);
  if(role==='admin')current.profile.name='Demo Administrator';
 }
 let run,listening;
 /* Fictional admin data. Held in memory only; nothing here is real or saved. */
 const admin=role==='admin'?{
  users:[
   ['Amira Example','amira.example@example.test','student','Grade 3'],['Bilal Sample','bilal.sample@example.test','student','Grade 4'],
   ['Chloe Placeholder','chloe.placeholder@example.test','student','Grade 5'],['Dev Imaginary','dev.imaginary@example.test','student','Grade 5'],
   ['Elena Fictional','elena.fictional@example.test','student','Grade 7'],['Farid Demo','farid.demo@example.test','student','Grade 9'],
   ['Ms Teacher One','teacher.one@example.test','teacher',''],['Mr Teacher Two','teacher.two@example.test','teacher',''],
   ['Demo Administrator','admin@example.test','admin','']
  ].map(([name,email,r,grade],i)=>({id:'demo-u'+i,name,email,role:r,grade})),
  courses:[
   {id:'demo-c1',title:'Greetings and Introductions',titleAr:'التَّحِيَّاتُ',grade:3,status:'published',owner:'teacher.one@example.test',updated:'2026-12-04T09:00:00.000Z'},
   {id:'demo-c2',title:'Family and Home',titleAr:'العَائِلَةُ',grade:5,status:'published',owner:'teacher.two@example.test',updated:'2026-12-02T11:30:00.000Z'},
   {id:'demo-c3',title:'Food and Drink',titleAr:'الطَّعَامُ',grade:4,status:'draft',owner:'teacher.one@example.test',updated:'2026-12-05T14:15:00.000Z'}
  ],
  settings:{pictures:true,layla:true},
  log:[{at:'2026-12-05T10:00:00.000Z',admin:'admin@example.test',action:'changed setting',target:'pictures on'},{at:'2026-12-03T08:20:00.000Z',admin:'admin@example.test',action:'unpublished course',target:'Weather Words'}]
 }:null;
 const GRADES=['KG',...Array.from({length:12},(_,i)=>'Grade '+(i+1))];
 const adminDemo=(path,input)=>{
  const logIt=(action,target)=>admin.log.unshift({at:new Date().toISOString(),admin:'admin@example.test',action,target});
  const clean=v=>typeof v==='string'?v.trim():'';
  switch(path){
   case 'admin/overview':return {students:admin.users.filter(u=>u.role==='student').length,teachers:admin.users.filter(u=>u.role==='teacher').length,admins:admin.users.filter(u=>u.role==='admin').length,published:admin.courses.filter(c=>c.status==='published').length,drafts:admin.courses.filter(c=>c.status==='draft').length,activeLearners:5,xp:1840,completed:37};
   case 'admin/users':{const q=clean(input.q).toLowerCase();return admin.users.filter(u=>!q||u.email.includes(q)||u.name.toLowerCase().includes(q)).map(u=>({...u}));}
   case 'admin/courses':return admin.courses.map(c=>({...c}));
   case 'admin/settings':
    for(const k of ['pictures','layla'])if(typeof input[k]==='boolean'){admin.settings[k]=input[k];logIt('changed setting',k+' '+(input[k]?'on':'off'));}
    return {...admin.settings};
   case 'admin/log':return admin.log.slice(0,30).map(x=>({...x}));
   case 'admin/grade':{
    const user=admin.users.find(u=>u.email===clean(input.email).toLowerCase()&&u.role==='student');
    if(!user)throw Error('No student account has that email.');
    if(!GRADES.includes(input.grade))throw Error('Choose a grade from KG to Grade 12.');
    user.grade=input.grade;logIt('set grade to '+input.grade,user.email);return {saved:true};
   }
   case 'admin/create-user':{
    const email=clean(input.email).toLowerCase(),name=clean(input.name).slice(0,32);
    if(!/^[^ @]+@[^ @]+\.[^ @]+$/.test(email))throw Error('Enter a valid email address.');
    if(!name)throw Error('Enter the name of the person.');
    if(input.role!=='student'&&input.role!=='teacher')throw Error('Choose teacher or student.');
    if(admin.users.some(u=>u.email===email))throw Error('That email already has an account.');
    admin.users.unshift({id:'demo-u'+Date.now(),name,email,role:input.role,grade:input.role==='student'&&GRADES.includes(input.grade)?input.grade:''});
    logIt('created '+input.role+' account',email);
    return {email,password:'Demo-Temp-2026'};
   }
   case 'admin/reset-password':{
    const user=admin.users.find(u=>u.email===clean(input.email).toLowerCase());
    if(!user)throw Error('No account has that email.');
    if(user.role==='admin')throw Error('Only student and teacher passwords can be reset here.');
    logIt('reset password',user.email);return {email:user.email,password:'Demo-Temp-2026'};
   }
   case 'admin/course':{
    const course=admin.courses.find(c=>c.id===input.id);
    if(!course)throw Error('That course no longer exists.');
    if(input.action==='unpublish'){course.status='draft';logIt('unpublished course',course.title);}
    else if(input.action==='delete'){admin.courses=admin.courses.filter(c=>c!==course);logIt('deleted course',course.title);}
    else throw Error('Choose unpublish or delete.');
    return {saved:true};
   }
  }
  throw Error('This feature needs a connected database. You can play the Arcade or browse lessons in this preview.');
 };
 return {
  state:current,
  lessons,
  request(path,body){
   if(demo&&role==='admin'&&path.startsWith('admin/'))return adminDemo(path,body||{});
   if(demo&&role==='parent'&&path==='parent/children'){
    const child=demo.student.state;
    return [{id:'demo-student',name:child.profile.name,grade:'Fictional learner',lessons:child.completed.length,videos:0,xp:child.xp,total:lessons.length,games:child.arcadeBests,recent:child.activity,assignments:demo.student.request('assignments'),recommendation:'Try an Arcade round as the demo student to see the result here.'}];
   }
   if(demo&&role==='student'&&path==='join'){
    const code=String(body?.code??'').trim().toUpperCase();
    if(!demo.rooms.some(room=>room.id===code))throw Error('Demo class code not found. Check the code or try ARABIC26.');
    demo.members.add(code);
    return {joined:true};
   }
   if(demo&&role==='student'&&path==='assignments'){
    return demo.assignments.filter(item=>demo.members.has(item.room)).map(item=>({
     ...item,name:demo.rooms.find(room=>room.id===item.room).name,
     completed:current.arcadeBests.some(best=>item.lesson==='arcade/'+best.game)
    }));
   }
   if(demo&&role==='teacher'){
    if(path==='courses'){
     if(!body)return demo.courses;
     const title=body.title?.trim();
     if(!title)throw Error('Enter a course title.');
     const course={id:crypto.randomUUID(),title,description:body.description.trim(),level:body.level,lesson:body.lesson||null};
     demo.courses.unshift(course);
     return course;
    }
    if(path==='classrooms')return demo.rooms;
    if(path==='classroom/create'){
     const name=body.name?.trim().slice(0,60);
     if(!name)throw Error('Enter a classroom name.');
     const id=crypto.randomUUID().slice(0,8).toUpperCase();
     demo.rooms.push({id,name,visible:0});
     return {code:id};
    }
    if(path.startsWith('classroom/')){
     const room=demo.rooms.find(item=>item.id===body?.room);
     if(!room)throw Error('Choose a demo classroom.');
     const student=demo.student.state, joined=demo.members.has(room.id);
     if(path==='classroom/report')return joined?[{alias:student.profile.name,xp:student.xp,lessons:student.completed.length}]:[];
     if(path==='classroom/learning')return joined?[{name:student.profile.name,lessons:student.completed.length,games:student.arcadeBests.length,latest:student.activity[0]?.at,accommodations:[]}]:[];
     if(path==='classroom/progress'){
      const day=n=>new Date(Date.now()-n*864e5).toISOString();
      const students=[
       {uid:'demo-s1',name:student.profile.name,grade:'Grade 5',level:'Beginner',xp:student.xp,lessons:student.completed.length,games:student.arcadeBests.length,videos:1,score:82,days7:4,days30:12,latest:day(0)},
       {uid:'demo-s2',name:'Kareem (fictional)',grade:'Grade 5',level:'Intermediate',xp:640,lessons:9,games:6,videos:3,score:91,days7:6,days30:20,latest:day(1)},
       {uid:'demo-s3',name:'Layla (fictional)',grade:'Grade 5',level:'Beginner',xp:210,lessons:4,games:2,videos:0,score:68,days7:2,days30:6,latest:day(3)},
       {uid:'demo-s4',name:'Omar (fictional)',grade:'Grade 5',level:'Complete Beginner',xp:40,lessons:1,games:0,videos:0,score:null,days7:0,days30:1,latest:day(15)}
      ];
      const mean=k=>Math.round(10*students.reduce((n,x)=>n+x[k],0)/students.length)/10,scored=students.filter(x=>x.score!==null);
      return {students,average:{count:students.length,xp:mean('xp'),lessons:mean('lessons'),games:mean('games'),videos:mean('videos'),days7:mean('days7'),score:Math.round(scored.reduce((n,x)=>n+x.score,0)/scored.length),active7:students.filter(x=>x.latest>=day(7)).length,needAttention:students.filter(x=>x.latest<day(7)).length}};
     }
     if(path==='classroom/student')return [{kind:'lesson',target:'l0',xp:50,at:new Date().toISOString(),score:90},{kind:'arcade',target:'match',xp:30,at:new Date(Date.now()-864e5).toISOString(),score:66}];
     if(path==='classroom/assignments')return demo.assignments.filter(item=>item.room===room.id).map(item=>({
      ...item,assigned:Number(joined),completed:Number(joined&&student.arcadeBests.some(best=>item.lesson==='arcade/'+best.game))
     }));
     if(path==='classroom/assign'){
      const title=body.title?.trim()||'Activity assignment';
      demo.assignments.push({id:crypto.randomUUID(),room:room.id,title,lesson:body.lesson});
      return {saved:true};
     }
     if(path==='classroom/visibility'){room.visible=Number(Boolean(body.visible));return {saved:true};}
    }
   }
   if(path==='settings'){
    const {dailyGoal,grade,...profile}=body;
    Object.assign(current.profile,profile);
    if(grade&&(!current.profile.grade||current.guest)&&!current.profile.gradeLocked)current.profile.grade=grade;
    if([10,20,30,50].includes(dailyGoal))current.dailyGoal=dailyGoal;
    return current;
   }
   if(path==='assignments'||path==='classroom-rankings')return [];
   if(path==='study'){
    current.study=[{lesson:body.lesson,at:new Date().toISOString()},...current.study.filter(x=>x.lesson!==body.lesson)];
    return current;
   }
   if(path==='attempt'&&body.kind==='game'&&String(body.target)==='4'){
    const pool=lessons.flatMap(lesson=>lesson.items).filter(item=>body.difficulty==='Challenge'?item.ar.includes(' '):item.ar.length>3&&!item.ar.includes(' '));
    const count=body.difficulty==='Gentle'?3:4;
    const questions=mix(pool).slice(0,5).map(item=>({
     type:'choice',prompt:body.visual?item.ar:'Listen and choose the matching meaning',
     ...(body.visual?{ar:true}:{audio:item.ar}),answer:item.en,
     options:mix([item.en,...mix([...new Set(pool.map(word=>word.en))].filter(value=>value!==item.en)).slice(0,count-1)])
    }));
    listening={id:crypto.randomUUID(),questions,position:0,misses:0};
    return {id:listening.id,total:questions.length,position:0,next:publicQuestion(questions[0])};
   }
   if(path==='answer'&&listening?.id===body.id&&listening.position===body.position){
    const round=listening,question=round.questions[round.position];
    if(body.answer!==question.answer){round.misses++;return {correct:false};}
    round.position++;
    if(round.position<round.questions.length)return {correct:true,position:round.position,next:publicQuestion(round.questions[round.position])};
    listening=null;
    const score=Math.round(100*round.questions.length/(round.questions.length+round.misses));
    current.activity=[{kind:'game',target:'4',at:new Date().toISOString(),score,xp:0,gems:0},...current.activity].slice(0,30);
    return {correct:true,finished:true,score,earned:false,state:current};
   }
   if(path==='arcade/start'){
    if(!Object.hasOwn(cabinets,body.game))throw Error('Choose an available game.');
    const world=body.world??(body.game==='cross'?6:null);
    const pool=lessons.find(x=>x.id===body.lesson)?.items||lessons.filter(x=>world===null?x.world===2:x.world===world).flatMap(x=>x.items);
    const level=Math.max(0,difficulty.indexOf(body.difficulty));
    const count=level===0||body.game==='dash'?3:4;
    const questions=mix(pool).slice(0,5).map(item=>({
     prompt:item.en,answer:item.ar,
     options:mix([item.ar,...mix([...new Set(pool.map(x=>x.ar).filter(x=>x!==item.ar))]).slice(0,count-1)])
    }));
    run={id:crypto.randomUUID(),config:{game:body.game,level,assist:body.assist,seed:Math.floor(Math.random()*1000000)},questions,position:0,turn:0,score:0,combo:0,misses:0};
    return {id:run.id,config:run.config,total:questions.length,position:0,turn:0,next:publicQuestion(questions[0]),score:0};
   }
   if(path==='arcade/move'){
    if(!run||run.id!==body.id||run.turn!==body.turn)throw Error('Restart this preview round.');
    const q=run.questions[run.position];
    const board=replayArcade(run.config,q.options.length,run.turn,body.inputs);
    if(board.hit===null)throw Error('Reach an answer rune first.');
    const correct=q.options[board.hit]===q.answer;
    run.combo=correct?run.combo+1:0;
    if(correct){
     run.position++;
     const bonus=run.config.game==='maze'?(run.combo===5?150:run.combo===3?50:0):(run.combo%3===0?50:0);
     run.score+=board.score+100+bonus;
    }
    else run.misses++;
    run.turn++;
    const {position,turn,combo}=run;
    if(position<run.questions.length)return {correct,position,turn,combo,score:run.score,next:publicQuestion(run.questions[position])};
    const score=run.score+250,accuracy=Math.round(100*position/(position+run.misses)),game=run.config.game;
    const previous=current.arcadeBests.find(x=>x.game===game);
    const best=!previous||score>previous.score?{game,score,accuracy}:previous;
    current.arcadeBests=[...current.arcadeBests.filter(x=>x.game!==game),best];
    if(demo)current.activity=[{kind:'arcade',target:game,at:new Date().toISOString()},...current.activity].slice(0,30);
    return {correct,done:true,position,turn,combo,score,accuracy,best,earned:false,state:current};
   }
   if(path==='attempt'&&body.kind==='lesson'){
    const lesson=lessons.find(item=>item.id===body.target);
    if(!lesson)throw Error('That lesson does not exist.');
    const all=lessons.flatMap(item=>item.items),near=lessons.filter(item=>item.world===lesson.world).flatMap(item=>item.items);
    const count=body.difficulty==='Gentle'?3:body.difficulty==='Challenge'?5:4;
    const questions=lesson.items.map(item=>{
     const close=[...new Set(near.map(word=>word.en).filter(value=>value!==item.en))];
     const far=[...new Set(all.map(word=>word.en).filter(value=>value!==item.en&&!close.includes(value)))];
     return {type:'meaning',item:item.id,prompt:item.ar,ar:true,answer:item.en,explanation:item.ar+' · '+item.en+' · '+item.say,options:mix([item.en,...[...mix(close),...mix(far)].slice(0,count-1)])};
    });
    const run={id:crypto.randomUUID(),lesson,questions,position:0,misses:0};
    lessonRuns.set(run.id,run);
    return {id:run.id,total:questions.length,position:0,next:exposeQuestion(questions[0])};
   }
   if(path==='answer'&&lessonRuns.has(body.id)){
    const run=lessonRuns.get(body.id);
    if(run.position!==body.position)throw Error('This question has already advanced.');
    const question=run.questions[run.position];
    if(body.answer!==question.answer){run.misses++;return {correct:false,explanation:question.explanation};}
    run.position++;
    if(run.position<run.questions.length)return {correct:true,position:run.position,next:exposeQuestion(run.questions[run.position])};
    lessonRuns.delete(run.id);
    const score=Math.round(100*run.questions.length/(run.questions.length+run.misses)),first=!current.completed.includes(run.lesson.id);
    if(first){
     current.completed=[...current.completed,run.lesson.id];
     addXp(50,5);
     current.activity=[{kind:'lesson',target:run.lesson.id,at:new Date().toISOString(),score,xp:50,gems:5},...current.activity].slice(0,60);
    }
    return {correct:true,finished:true,score,earned:first,state:current};
   }
   if(path==='call'){
    const said=(body.history||[]).filter(t=>t.role==='user').length;
    const demo=[
     {reply:'جَمِيلٌ! مَا اسْمُكَ؟',transliteration:'Jamīl! Mā ismuka?',translation:'Lovely! What is your name?',tip:'',suggestions:[{ar:'اسْمِي ...',tr:'Ismī ...',en:'My name is ...'}]},
     {reply:'أَهْلًا! هَلْ تُحِبُّ القَهْوَةَ؟',transliteration:'Ahlan! Hal tuḥibbu l-qahwa?',translation:'Welcome! Do you like coffee?',tip:'',suggestions:[{ar:'نَعَمْ',tr:'Naʿam',en:'Yes'},{ar:'لَا، شُكْرًا',tr:'Lā, shukran',en:'No, thank you'}]},
     {reply:'مُمْتَازٌ! أُرِيدُ عَصِيرًا. وَأَنْتَ؟',transliteration:'Mumtāz! Urīdu ʿaṣīran. Wa anta?',translation:'Excellent! I want juice. And you?',tip:'Say “urīdu” to mean “I want”.',suggestions:[{ar:'أُرِيدُ مَاءً',tr:'Urīdu māʾan',en:'I want water'}]}
    ][Math.min(said-1,2)]||{reply:'رَائِعٌ! إِلَى اللِّقَاءِ.',transliteration:'Rāʾiʿ! Ilā l-liqāʾ.',translation:'Great! See you later.',tip:'',suggestions:[]};
    return {...demo,mood:'happy'};
   }
   if(path==='reward'){
    const stars=Math.min(3,Math.max(0,Number.parseInt(body.stars,10)||0)),pct=Math.min(100,Math.max(0,Number.parseInt(body.pct,10)||0));
    const xp={game:4+stars*4,talk:15,placement:30,badge:20,topic:8,quiz:3+Math.round(pct/10)}[body.kind]||0;
    const key=body.kind+':'+body.target;
    if(!xp||paidRewards.has(key))return {earned:false,xp:0,state:current};
    paidRewards.add(key);addXp(xp);
    return {earned:true,xp,state:current};
   }
   if(path==='teaching/complete'){
    const right=Math.min(40,Math.max(0,Number.parseInt(body.correct,10)||0));
    addXp(25+Math.min(30,right*3),Math.min(5,Math.floor(right/3)));
    current.activity=[{kind:'arcade',target:'teach:'+String(body.id),at:new Date().toISOString(),score:null,xp:25,gems:0},...current.activity].slice(0,60);
    return {earned:true,state:current};
   }
   if(path==='call/complete'){
    const turns=Math.min(20,Math.max(0,Number.parseInt(body.turns,10)||0));
    if(turns<3)return {earned:false,state:current};
    addXp(20+Math.min(20,turns*2),Math.min(5,Math.floor(turns/2)));
    return {earned:true,state:current};
   }
   if(path==='adventure/complete'){
    const stars=Math.min(3,Math.max(1,Number.parseInt(body.stars,10)||1));
    addXp(30+15*stars,0);
    return {earned:true,state:current};
   }
   if(path==='streak/freeze'){
    if(current.gems<current.freezeCost)throw Error('You need '+current.freezeCost+' gems to buy a streak freeze.');
    if(current.freezes>=current.maxFreezes)throw Error('You already have the maximum number of streak freezes.');
    current.gems-=current.freezeCost;current.freezes++;
    return current;
   }
   throw Error('This feature needs a connected database. You can play the Arcade or browse lessons in this preview.');
  }
 };
}

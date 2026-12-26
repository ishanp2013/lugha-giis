import { tutorTopics,roleplayTopics,guidedReply } from './tutor-topics.mjs';
import { createPreview } from './ui-preview.mjs';
import { cabinets,difficulty } from './arcade-engine.mjs';
import { mountArcade } from './arcade-ui.mjs';
import { mountGardens } from './greeting-gardens.mjs';
import { createSpeechService } from './arabic-audio.mjs';
import { mountSmartArabic } from './smart-arabic.mjs';
import { icon as gsgIcon } from './gsg-icons.mjs';
import { createEngage, flame } from './engage.mjs';
import { mountLessonPlayer } from './lesson-player.mjs';
import { createPath } from './path.mjs';
import { createPlayZone } from './playzone.mjs';
import { mountQuestGame } from './quest-game.mjs';
import { mountCall } from './call.mjs';
import { createTeach, mountTeach } from './teach.mjs';
import { mountStudio } from './studio.mjs';
import { startMotion } from './motion.mjs';
import { mountLayla } from './layla.mjs';
import { mountAdmin } from './admin.mjs';
import { mountGoogleSignIn } from './google-signin.mjs';
import { mountPlacement } from './placement-ui.mjs';
import { apply as applyStyle } from './modes.mjs';
import { useAccount } from './account-storage.mjs';
import { LEVEL_TITLES } from './levels.mjs';
import { initRewards,totalXp,avatarSvg,rewardsPage,mountRewardsPage } from './rewards.mjs';
import { GRADES, DEFAULT_GRADE, tierFor, gradeNumber } from './grade.mjs';
import { worlds,games,cosmetics,alphabetLetters } from './content.mjs';
const $=selector=>document.querySelector(selector);
const main=$('#main'), dialog=$('#dialog');
const escape=value=>String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
const ar=value=>'<bdi class="ar" dir="rtl" lang="ar">'+escape(value)+'</bdi>';
const rich=value=>/\p{Script=Arabic}/u.test(value)?ar(value):escape(value);
const paths={
 speaker:'M4 10h4l5-4v12l-5-4H4z M16 9a4 4 0 0 1 0 6 M18 6a8 8 0 0 1 0 12',
 home:'M3 10 12 3l9 7v10H3z M9 20v-6h6v6',map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15 M15 6v15',game:'M7 8h10c3 0 4 3 5 7s-2 5-4 3l-2-2H8l-2 2c-2 2-5 1-4-3s2-7 5-7z M7 11v4m-2-2h4m7 0h1m2 2h1',chat:'M3 4h18v13H9l-6 4z M8 10h8m-8 3h5',pen:'M4 16 16 4l4 4L8 20H4z M13 7l4 4',video:'M3 5h18v14H3z M10 9l5 3-5 3z',revision:'M4 11a8 8 0 1 1 3 7 M4 5v6h6',chart:'M4 20h16 M6 17v-4m6 4V8m6 9V4',gift:'M3 9h18v4H3z M5 13v8h14v-8 M12 9v12 M12 9C2 9 6 0 12 9c6-9 10 0 0 0z',settings:'M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',flame:'M12 22c-6 0-9-5-6-10 1 2 3 2 3 0-1-5 2-7 4-10-1 5 6 7 6 13 0 4-3 7-7 7z',gem:'M3 8l4-4h10l4 4-9 12z M3 8h18m-13 0 4 12 4-12',bolt:'M13 2 4 14h7l-1 8 10-12h-7z',target:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18 M12 7a5 5 0 1 0 0 10 5 5 0 1 0 0-10 M12 11v2',lock:'M6 10h12v11H6z M8 10V7a4 4 0 0 1 8 0v3',spark:'M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z',more:'M5 12h1m5 0h1m5 0h1',play:'m8 5 11 7-11 7z',help:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18 M9 9a3 3 0 1 1 4 3l-1 2m0 3h.01'
};
const icon=name=>'<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+(paths[name]||paths.spark)+'"/></svg></span>';
paths.friends='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0';
const engage=createEngage({escape,icon});
const learningMap=createPath({escape});
const playZone=createPlayZone({escape});
const teach=createTeach({escape});
let pzTab='all';
let friendsData=null,friendQuery='',friendResults,friendTimer;
const nav=[['home','Home','home'],['learn','Learn','revision'],['teach','Teachings','pen'],['call','Call a Friend','chat'],['adventure','Adventure','map'],['tutor','AI Tutor','chat'],['writing','Writing Lab','pen'],['friends','Friends & League','friends'],['classroom','My Classroom','map'],['progress','My Progress','chart'],['rewards','Rewards','gift'],['settings','Settings','settings'],['revision','Revision','revision'],['about','About','help']];
const btn=(title,action,cls='')=>'<button type="button" class="btn '+cls+'" data-action="'+escape(action)+'">'+title+'</button>';
const link=(title,route,cls='')=>'<a class="btn '+cls+'" href="#'+route+'">'+title+'</a>';
const opts=(values,value)=>values.map(x=>'<option '+(x===value?'selected':'')+'>'+escape(x)+'</option>').join('');
const intro=(title,desc)=>'<div class="section-intro"><h1>'+title+'</h1><p>'+desc+'</p></div>';
const progress=(value,label)=>'<div class="progress" role="progressbar" aria-label="'+escape(label)+'" aria-valuenow="'+Math.round(Math.min(100,Math.max(0,value)))+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+Math.max(0,Math.min(100,value))+'%"></i></div>';
const card=(symbol,title,desc,control='',color='lavender')=>'<article class="panel card"><div class="tile-icon '+color+'">'+symbol+'</div><h3>'+title+'</h3><p>'+desc+'</p>'+control+'</article>';
let state,lessons=[],route='home',args=[],round,study,toastTimer,recognition,tracking=0,busy=false;
let parentChildren=[],parentChild='',signInRole='student',accountRequest=0;
let preview, earcons, gameRun, disposeArcade=()=>{}, branding={logo:false};
let demoReturn;
const demoCredentials={student:['demo-student','LughaPlay26!'],admin:['demo-admin','LughaAdmin26!'],teacher:['demo-teacher','LughaTeach26!']};
const demoWorkspace={rooms:[{id:'ARABIC26',name:'Demo Arabic Classroom',visible:0}],assignments:[],courses:[],members:new Set()};
const demoPortals={student:createPreview(demoWorkspace,'student'),admin:createPreview(demoWorkspace,'admin'),teacher:createPreview(demoWorkspace,'teacher')};
demoWorkspace.student=demoPortals.student;
let tutor={topic:null,history:[],ai:false},video=null,writing={index:0,dictation:false},filters={},assignments=[];
let resetSmartArabic=()=>{};
let canRecover=false;
let recordings=new Map();
async function api(path,data){
 if(preview)return preview.request(path,data);
 const res=await fetch('/api/'+path,data===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const payload=await res.json();
 if(!res.ok)throw Object.assign(Error(payload.error||'Please try again.'),{status:res.status});
 return payload;
}
function notify(text){
 const node=$('#toast');node.textContent=text;node.classList.add('visible');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('visible'),4800);
}
function apply(){
 const p=state.profile,b=document.body;
 b.dataset.mode=p.mode;b.dataset.theme=p.theme;b.dataset.motion=p.motion;b.dataset.reading=p.readingFont===true;b.dataset.simplified=p.simplified===true;
 b.style.setProperty('--ar',(p.arabic+(p.mode==='Dyslexia'?18:0))/100);
 b.style.setProperty('--en',(p.english+(p.mode==='Dyslexia'?12:0))/100);
 b.style.setProperty('--spacing',p.mode==='Dyslexia'?Math.max(1.85,p.spacing):p.spacing);
}
const RAIL={
 book:'<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>',
 doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
 check:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
 cards:'<rect x="3" y="7" width="14" height="12" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v10"/>',
 headphones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
 file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
 game:'<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4M15.5 12h.01M18 14h.01"/>',
 trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8"/>',
 more:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
 sliders:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'
};
const railIcon=name=>'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+RAIL[name]+'</svg>';
/* Keep each account's on-device progress separate, before any screen reads it. */
function claimStorage(){if(state)useAccount(state.demo?'demo-'+state.role:state.uid||(state.guest?'guest':'account'));}
function chrome(){
 claimStorage();
 const active=id=>id===[route,...args].join('/')||(id==='videos'&&['videos','arcade','game'].includes(route));
 const links=(list)=>list.map(([id,title,symbol])=>'<a href="#'+id+'" class="nav-link '+(active(id)?'active':'')+'" '+(active(id)?'aria-current="page"':'')+'>'+(active(id)?'<i class="nav-pill" aria-hidden="true"></i>':'')+icon(symbol)+escape(title)+(id==='friends'&&state.friendRequests>0?'<span class="nav-badge" aria-label="'+state.friendRequests+' friend requests">'+state.friendRequests+'</span>':'')+'</a>').join('');
 if(state.role==='parent'||state.role==='teacher'||state.role==='admin'){
  const parent=state.role==='parent', admin=state.role==='admin', label=admin?'Admin Portal':parent?'Parent Portal':'Teacher Portal';
  const portalLinks=(admin?[['admin','Admin','chart'],['studio','Course Studio','pen']]:parent?parentNavigation:[['teacher','My Classrooms','map']]).concat([['settings','Settings','settings']]);
  $('#sidebar').innerHTML='<a href="#'+state.role+'" class="brand"><span class="logo" lang="ar">ل</span><span>LUGHA<small>'+label+'</small></span></a><nav aria-label="'+label+'">'+links(portalLinks)+'</nav>';
  $('#mobile').innerHTML=links(portalLinks);
  $('#topbar').innerHTML='<div class="top-heading">'+schoolLogo('header-logo')+'<span class="crumb">'+label+'</span></div>'+btn('Sign out','logout','outline small');
  return;
 }
 if(state.role==='student'){
  const cid=route==='teach'&&args[0]?args[0]:'', sub=args[1]||'';
  const item=(href,label,ic,on)=>'<a href="#'+href+'" class="nav-link '+(on?'active':'')+'" '+(on?'aria-current="page"':'')+'>'+(on?'<i class="nav-pill" aria-hidden="true"></i>':'')+railIcon(ic)+'<span>'+label+'</span></a>';
  const tools=[['','Learn','book'],['notes','Notes','doc'],['quiz','Quiz','check'],['flashcards','Flashcards','cards'],['talk','Talk','chat'],['games','Games','game'],['podcast','Podcast','headphones'],['source','Source','file']];
  const rail=cid?tools.map(([k,label,ic])=>item('teach/'+cid+(k?'/'+k:''),label,ic,k?sub===k:(sub===''||/^\d+$/.test(sub)))).join(''):item('home','Learn','book',route==='home'||route==='teach');
  const bottom=item('rewards','Rewards','trophy',route==='rewards')+item('more','More','more',route==='more')+item('settings','Settings','sliders',route==='settings');
  $('#sidebar').innerHTML='<a href="#home" class="brand" aria-label="LUGHA home"><span class="logo" lang="ar">ل</span><span>LUGHA</span></a><nav aria-label="Learning tools">'+rail+'</nav><nav class="rail-bottom" aria-label="More">'+bottom+'</nav>';
  $('#mobile').innerHTML=cid?tools.map(([k,label,ic])=>item('teach/'+cid+(k?'/'+k:''),label,ic,k?sub===k:(sub===''||/^\d+$/.test(sub)))).join(''):item('home','Learn','book',route==='home'||route==='teach')+item('rewards','Rewards','trophy',route==='rewards')+item('more','More','more',route==='more')+item('settings','Settings','sliders',route==='settings');
  $('#topbar').innerHTML='<div class="top-heading"><a href="#home" class="wordmark">lugha</a><span class="crumb-sep">&#8250;</span><a class="crumb-link" href="#home">Home</a>'+(cid?'<span class="crumb-sep">&#8250;</span><span class="crumb" data-crumb></span>':'')+'</div><div class="top-stats"><button type="button" data-action="streak" class="chip streak-chip '+(state.atRisk?'at-risk':'')+'" aria-label="'+state.streak+' day streak. Open streak calendar" title="Day streak"><span class="fire">'+flame(18)+'</span>'+state.streak+'</button><a href="#rewards" class="chip xp-chip" aria-label="'+totalXp(state)+' XP" title="XP and rewards"><span class="xp">'+icon('bolt')+'</span>'+totalXp(state)+'</a><button class="avatar rw-topav" data-action="'+(state.guest?'account':'profile')+'" aria-label="Account">'+avatarSvg()+'</button></div>';
  return;
 }
 $('#sidebar').innerHTML='<a href="#home" class="brand"><span class="logo" lang="ar">ل</span><span>LUGHA<small>A GIIS Student Innovation</small></span></a><div class="label nav-label">Explore</div><nav aria-label="Explore">'+links(nav.slice(0,6))+'</nav><div class="label nav-label">Your journey</div><nav aria-label="Your journey">'+links(nav.slice(6).concat(state.role==='parent'?[['parent','Family progress','chart']]:state.role==='teacher'?[['teacher','Classrooms','chart']]:state.role==='admin'?[['admin','Content Studio','pen']]:[]))+'</nav><div class="sidebar-bottom"><a class="mode-link" href="#settings">'+icon('help')+'Accessibility</a></div>';
 $('#mobile').innerHTML=links([nav[0],nav[1],nav[2],nav[3],['more','More','more']]);
 $('#topbar').innerHTML='<div class="top-heading">'+schoolLogo('header-logo')+'<span class="crumb">'+escape(nav.find(x=>x[0]===route)?.[1]||({world:'Adventure',lesson:'Adventure',activity:'Practice',materials:'Study Materials',teacher:'Classrooms',admin:'Content Studio',more:'Explore'})[route]||'LUGHA')+'</span></div><div class="top-stats"><button type="button" data-action="streak" class="chip streak-chip '+(state.atRisk?'at-risk':'')+'" aria-label="'+state.streak+' day streak. Open streak calendar"><span class="fire">'+flame(18)+'</span>'+state.streak+'</button><a href="#rewards" class="chip" aria-label="'+state.gems+' gems"><span class="gem">'+icon('gem')+'</span>'+state.gems+'</a><a href="#progress" class="chip"><span class="xp">'+icon('bolt')+'</span>'+state.xp+' XP</a><button class="avatar" data-action="'+(state.guest?'account':'profile')+'" aria-label="Account">'+escape(cosmetics[state.profile.equipped]?.[2]||state.profile.avatar)+'</button></div>';
}
function unlocked(world){return Boolean(preview)||world===0||state.bosses.includes(world-1);}
function recommended(){
 const next=lessons.find(x=>unlocked(x.world)&&!state.completed.includes(x.id));
 if(next)return next;
 return lessons.find(x=>x.id===state.study[0]?.lesson)||lessons[0];
}
function worldRow(world,index){
 const status=state.bosses.includes(index)?'Completed':unlocked(index)?'Available':'Locked';
 return '<a class="world" href="#world/'+index+'"><span class="tile-icon '+world[3]+'" aria-hidden="true">'+world[1]+'</span><span class="fill"><span class="world-title">'+world[0]+'</span><br><span class="meta">'+world[2]+'</span></span><span class="world-status '+(status==='Locked'?'locked':'')+'">'+status+'</span></a>';
}
function levelPanel(){
 const pct=state.next?100*(state.xp-state.base)/(state.next-state.base):100;
 return '<section class="panel"><div class="heading"><h3>Your level</h3>'+icon('bolt')+'</div><div class="level-content"><div class="ring" style="--pct:'+pct+'%" aria-label="Level '+(state.level+1)+'"><span>Lv '+(state.level+1)+'</span></div><div class="fill"><strong>'+LEVEL_TITLES[Math.min(state.level,LEVEL_TITLES.length-1)]+'</strong>'+progress(pct,'XP to next level')+'<div class="meta">'+state.xp+' XP '+(state.next?'· '+(state.next-state.xp)+' to next level':'· Max level')+'</div></div></div></section>';
}
function missionDeck(){
 return '<section class="mission-deck" aria-labelledby="play-today"><div class="heading"><h2 id="play-today">More ways to practise</h2></div><div class="side-missions">'+
 '<a class="side-mission mint" href="#call"><span class="side-symbol" aria-hidden="true">☎</span><strong>Call a friend</strong><span>Talk in Arabic with a character.</span></a>'+
 '<a class="side-mission blue" href="#revision"><span class="side-symbol" aria-hidden="true">↻</span><strong>Rematch</strong><span>Take on words you’ve met before.</span></a>'+
 '<a class="side-mission yellow" href="#rewards"><span class="side-symbol" aria-hidden="true">◇</span><strong>Treasure chest</strong><span>Equip a reward with earned gems.</span></a></div></section>';
}
function schoolLogo(cls=''){
 return branding.logo?'<img src="/giis-logo.png" class="giis-logo '+cls+'" alt="Global Indian International School">':'';
}
function about(){
 return intro('About LUGHA','Play. Learn. Connect.')+'<section class="panel">'+schoolLogo()+'<h2>A GIIS Student Innovation</h2><p>LUGHA is an Arabic learning and arcade project developed as a student innovation. Its challenges draw inspiration from GIIS’s holistic approach to education.</p><a class="btn outline" href="https://globalindianschool.org/the-gsf-difference/9gems/" target="_blank" rel="noopener noreferrer">GIIS 9GEMS framework</a></section>';
}
function records(){
 return '';
}
function arcadePage(){
 const name=args[0], game=Object.hasOwn(cabinets,name)&&cabinets[name];
 if(!game)return intro('Game unavailable','Choose a cabinet in LUGHA Arcade.')+link('My Classroom','classroom');
 if(gameRun?.config.game!==name||!gameRun?.next){
  const best=state.arcadeBests?.find(x=>x.game===name);
  const proficiency=['Complete Beginner','Beginner','Intermediate','Advanced'].indexOf(state.profile.level);
  const suggested=difficulty[state.profile.mode==='Normal'?Math.min(3,Math.max(proficiency,best?.accuracy>=85?2:1)):0];
  return '<section class="panel arcade-frame">'+link('My Classroom','classroom','outline small')+'<div class="arcade-cover" style="border-radius:14px;margin-top:10px"><h1>'+game.title+'</h1><p>'+game.description+'</p></div><p>'+game.instructions+'</p><p>Use arrow keys, WASD, or swipe on the game. Press P to pause. You can slow the game down or speed it up at any time. '+(best?'Personal best: '+best.score+' points.':'')+'</p><form id="arcade-start"><label>Difficulty<select name="difficulty">'+opts(difficulty,suggested)+'</select></label><label>Question world<select name="world"><option value="">Mixed practice</option>'+worlds.map((world,i)=>'<option value="'+i+'" '+(args[1]===String(i)?'selected':'')+'>'+world[0]+'</option>').join('')+'</select></label><label class="check"><input type="checkbox" name="assist" '+(state.profile.mode!=='Normal'||state.profile.schoolAssist?'checked':'')+'> Untimed assist · remove hazards and move one step at a time</label><button class="btn">Start game</button></form></section>';
 }
 if(gameRun.done)return '<section class="panel arcade-frame celebrate"><h1>Mission complete</h1><p>'+game.title+' · '+gameRun.score+' points · '+gameRun.accuracy+'% accuracy</p><p>Personal best: '+gameRun.best.score+' points'+(gameRun.earned?' · +50 XP · +5 gems':'')+'</p><div class="row">'+btn('Play again','arcadereset')+link('My Classroom','classroom','outline')+(gameRun.lesson?link(gameRun.accuracy<80?'Review lesson':'Continue lesson','lesson/'+gameRun.lesson,'subtle'):'')+'</div></section>';
 return '<section class="panel arcade-frame arcade-play" data-game="'+name+'"><div class="arcade-top"><div><h2>'+game.title+'</h2><div id="arcade-checkpoint" class="meta"></div></div><div class="arcade-hud"><span id="arcade-combo" class="arcade-combo"></span><div class="arcade-score"><span id="arcade-score">0</span> pts</div></div></div><div class="arcade-progress" aria-hidden="true"><i id="arcade-progress"></i></div><div class="arcade-ask"><span class="arcade-ask-label">Find</span><div class="arcade-prompt" id="arcade-prompt"></div></div><ul class="arcade-runes" aria-label="Answer choices">'+[...'ABCD'].map(letter=>'<li data-rune hidden><span class="rarity">'+letter+'</span><bdi lang="ar" dir="rtl"></bdi></li>').join('')+'</ul><div id="arcade-audio" class="row arcade-audio" aria-label="Arcade pronunciation"><button type="button" class="btn outline small" data-question-audio>Hear question</button>'+[...'ABCD'].map(letter=>'<button type="button" class="btn outline small" data-option-audio>Hear '+letter+'</button>').join('')+btn('Stop audio','tutorstop','outline small')+'</div><div class="cabinet-scene"><canvas id="arcade-canvas">Use the directional buttons below to move.</canvas></div><div class="pad" aria-label="Game controls">'+[['w','◀','Move left'],['n','▲','Move up'],['s','▼','Move down'],['e','▶','Move right']].map(([key,label,desc])=>'<button type="button" data-move="'+key+'" aria-label="'+desc+'" class="btn subtle">'+label+'</button>').join('')+(game.action?'<button type="button" class="btn subtle" data-move="x">'+game.action+'</button>':'')+'<button type="button" class="btn outline" id="arcade-pause">Pause</button>'+btn('Restart','arcadereset','outline')+'</div><div class="arcade-tools"><button type="button" class="btn subtle small" id="arcade-speed">Speed</button><button type="button" class="btn subtle small" id="arcade-sound">Sound</button></div><p id="arcade-status" class="arcade-status" role="status"></p></section>';
}
function report(){
 const certificate=args[0]==='certificate';
 return '<section class="panel print-sheet">'+schoolLogo()+'<p>A GIIS Student Innovation</p><h1>'+(certificate?'LUGHA achievement certificate':'LUGHA student progress report')+'</h1><p>'+escape(state.profile.name)+'</p>'+(certificate?'<ul>'+state.achievements.filter(x=>x[2]).map(x=>'<li>'+escape(x[0])+'</li>').join('')+'</ul>':'<p>'+state.completed.length+' lessons completed · '+state.xp+' XP · '+state.bosses.length+' worlds cleared</p>'+records())+btn('Print','print','outline')+'</section>';
}
function home(){
 const next=recommended();
 const start=state.completed.length||state.study.length?'Continue learning':'Start learning';
 return '<div class="welcome"><div><div class="label">Student Portal</div><h1>Marhaban, '+escape(state.profile.name)+'! <span aria-hidden="true">✦</span></h1><p>Choose your next mission and start exploring.</p></div>'+link(icon('settings')+' Accessibility','settings','outline small')+'</div><div class="dashboard"><div class="stack"><section class="hero" aria-label="Your next lesson"><div class="hero-content"><span class="eyebrow">Your next lesson</span><h2>'+escape(worlds[next.world][0])+'</h2><p>'+escape(next.title)+'</p>'+link(icon('play')+' '+start,'lesson/'+next.id)+'</div></section>'+learningMap.learningPath(state,lessons,worlds,unlocked,next)+missionDeck()+'<section class="panel"><h3>School values challenge</h3><p>Explore Emirati heritage while crossing the map.</p>'+link('Play Cultural Explorer','arcade/cross/6','subtle small')+'</section></div><div class="stack">'+engage.streakCard(state)+engage.goalCard(state)+levelPanel()+'<section class="panel quest"><div class="quest-title"><div class="tile-icon">'+icon('target')+'</div><div><h3>Daily quest</h3><div class="meta">100 XP · 10 gems</div></div></div><p>'+ (state.daily?'Quest complete!':'Complete 2 lessons today.')+'</p>'+progress(state.dailyCount*50,'Daily quest')+'<span class="meta">'+Math.min(state.dailyCount,2)+' / 2 lessons</span>'+link(state.daily?'View progress':'Continue quest',state.daily?'progress':'lesson/'+next.id,'subtle wide small')+'</section><section class="panel"><div class="heading"><h3>Quick practice</h3></div>'+[['games','Word Match','Learn through play','game','mint'],['tutor','Practise with Layla','Arabic conversation','chat','pink'],['writing','Writing Lab','Build handwriting skills','pen','blue']].map(([dest,title,detail,symbol,color])=>'<a class="quick" href="#'+(dest==='games'?'game/0':dest)+'"><span class="tile-icon '+color+'">'+icon(symbol)+'</span><span><strong>'+title+'</strong><span class="meta">'+detail+'</span></span></a>').join('')+'</section>'+records()+'</div></div>';
}
function worldPage(){
 const index=Number(args[0]), world=worlds[index];
 if(!world)return intro('World unavailable','Choose a world from the map.');
 const list=lessons.filter(x=>x.world===index),open=unlocked(index);
 const done=list.filter(x=>state.completed.includes(x.id)).length;
 return '<div class="panel hero-mini '+world[3]+'"><div class="tile-icon">'+world[1]+'</div><div><h1>'+world[0]+'</h1><p>'+world[2]+'</p></div></div><p>'+ (open?done+' of '+list.length+' lessons completed':'Clear '+worlds[index-1][0]+' to unlock this world.')+'</p><div class="grid">'+list.map((lesson,i)=>card('✦',escape(lesson.title),lesson.items.length+' learning items · '+(state.completed.includes(lesson.id)?'Completed':'Knowledge check'),open?link(state.completed.includes(lesson.id)?'Review lesson':'Open lesson','lesson/'+lesson.id,'subtle'):'',world[3])).join('')+card('♜','World challenge',state.bosses.includes(index)?'Completed · replay for practice':'Finish the lessons to open the challenge.',open&&done===list.length?btn('Start boss battle','start:boss:'+index):'','yellow')+'</div>';
}
function lessonPage(){
 const lesson=lessons.find(x=>x.id===args[0]);
 if(!lesson)return intro('Lesson not found','That lesson does not exist.')+link('Back to the learning path','home');
 if(!unlocked(lesson.world))return intro('Lesson locked','Complete the previous world challenge to continue.')+link('Open the learning path','home');
 return '<div id="lesson-player" class="lesson-player-host" aria-label="Lesson: '+escape(lesson.title)+'"></div>';
}
function soundButtons(value,label='Listen'){
 const encoded=encodeURIComponent(value);
 return btn(icon('speaker')+' '+label,'speak:'+encoded,'outline small')+btn('Replay slowly','speakslo:'+encoded,'outline small')+btn('Stop audio','tutorstop','outline small');
}
function gamePage(){
 const index=Number(args[0]),g=games[index];
 if(!g)return intro('Game unavailable','Choose a game from Play Zone.')+link('My Classroom','classroom');
 if(index===11)return intro('Boss Battle','Complete a world’s lessons before taking its boss challenge.')+link('Open the learning path','home');
 return '<section class="panel activity">'+link('My Classroom','classroom','outline small')+'<p class="tile-icon art-chip">'+g[2]+'</p><h2>'+g[0]+'</h2><p>'+g[1]+'</p><form id="game-form"><label>Difficulty<select name="difficulty">'+opts(['Gentle','Standard','Challenge'],tierFor(state.profile).difficulty)+'</select></label>'+(index===4?'<label>Format<select name="format">'+opts(['Audio','Text'],'Audio')+'</select></label>':'')+'<button class="btn">Play</button></form></section>';
}
async function start(kind,target,difficulty,visual=false){
 const active=await api('attempt',{kind,target:String(target),difficulty:difficulty||tierFor(state.profile).difficulty,visual});
 round={...active,kind,target,difficulty,visual,combo:0,bestCombo:0,order:[],pairs:[],selected:[],feedback:'',correct:false,score:null};
 if(route==='activity')render();else location.hash='activity';
 if(state.profile.audioInstructions) setTimeout(()=>{if(route==='activity'&&round?.id===active.id)speak(active.next.type==='trace'?'Trace the letters or use the keyboard.':'Choose or build your answer. You can try again.','en',true);},250);
}
function checkpointTrail(r){
 return '<ol class="checkpoint-trail" aria-label="Round checkpoints">'+Array.from({length:r.total},(_,i)=>{
  const status=i<r.position?'cleared':i===r.position?'current':'ahead';
  return '<li class="'+status+'" '+(status==='current'?'aria-current="step"':'')+' aria-label="Checkpoint '+(i+1)+', '+status+'">'+(status==='cleared'?'✓':i+1)+'</li>';
 }).join('')+'</ol>';
}
function victory(r){
 if(r.kind==='writing'||r.next.type==='trace')return '';
 const stars=r.score===100?3:r.score>=75?2:1;
 return '<div class="victory-stars" aria-label="'+stars+' out of 3 stars"><span aria-hidden="true">'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</span></div>'+(r.bestCombo>=2?'<p class="combo-badge">Best combo ×'+r.bestCombo+'</p>':'');
}
function activityPage(){
 if(!round)return intro('Choose a practice activity','Open a lesson to practise.')+link('Open the learning path','learn');
 const r=round,q=r.next;
 const title=({lesson:lessons.find(x=>x.id===r.target)?.title,game:games[r.target]?.[0],boss:'World challenge',revision:'Revision mission',writing:'Writing check',video:'Story check',placement:'Placement quiz'})[r.kind];
 if(r.recommendation)return '<section class="panel activity"><h2>Suggested starting level</h2><p>'+escape(r.recommendation)+' · '+r.score+'% score</p><p>Choose this level to personalise Layla and save it in your profile. Adventure worlds still unlock through practice.</p><div class="row">'+btn('Use suggested level','placementlevel')+link('Return to Settings','settings','outline')+'</div></section>';
 if(r.score!==null)return '<section class="panel activity celebrate"><div class="tile-icon art-chip">🦊</div>'+victory(r)+'<h2>Great work, '+escape(state.profile.name)+'!</h2><p>'+escape(title)+(q.type==='trace'?' · self-assessment saved':' complete · '+r.score+'% score')+'</p><p>'+ (preview?'This practice result lasts until you refresh.':r.earned?'Your progress and rewards are saved.':'Your earlier completion rewards are already saved.')+'</p><div class="row">'+link('Continue learning',r.kind==='boss'?'adventure':r.kind==='lesson'?'world/'+lessons.find(x=>x.id===r.target).world:'home')+btn('Replay','replay','outline')+link('View progress','progress','outline')+'</div></section>';
 let controls='';
 const options=q.options||[];
 if(q.type==='order'){
  controls='<div class="answer-box" aria-label="Your answer">'+ar(r.order.map(i=>options[i]).join(q.join))+'</div><div class="row keypad">'+options.map((x,i)=>btn(ar(x),'order:'+i,'outline'+(r.order.includes(i)?' used':''))).join('')+'</div><div class="row">'+btn('Undo','undoorder','outline')+btn('Check answer','checkorder')+'</div>';
 }else if(q.type==='memory'){
  const used=r.pairs.flat();
  controls='<p>Turn over two cards at a time. Submit your pairs when all cards are placed.</p><div class="options">'+options.map((x,i)=>'<button class="btn option" data-action="memory:'+i+'" aria-label="'+escape(used.includes(i)||r.selected.includes(i)?x:'Card '+(i+1))+'" '+(used.includes(i)||r.selected.includes(i)?'disabled':'')+'>'+(used.includes(i)||r.selected.includes(i)?rich(x):'Card '+(i+1))+'</button>').join('')+'</div>'+r.pairs.map(pair=>'<span class="chip">'+pair.map(i=>rich(options[i])).join(' / ')+'</span>').join(' ')+'<div class="row">'+btn('Reset cards','resetmemory','outline')+(used.length===options.length?btn('Check pairs','checkmemory'):'')+'</div>';
 }else if(q.type==='trace'){
  controls=canvas(q.prompt)+'<p>Compare your writing with the guide, then confirm your self-assessment.</p>'+btn('I reviewed my work','trace-answer');
 }else{
  controls=(q.audio?soundButtons(q.audio)+btn('Start text version','visualgame','subtle small'):'')+'<div class="options">'+options.map((x,i)=>btn(rich(x),'answer:'+i,'option '+(r.kind==='game'&&Number(r.target)===2?'balloon':''))).join('')+'</div>';
 }
 const dash=Number(r.target)===6||Number(r.target)===7;
 return '<section class="panel activity"><p class="label">'+escape(title)+'</p><h2>Question '+(r.position+1)+' of '+r.total+'</h2>'+checkpointTrail(r)+(r.combo>=2?'<div class="combo-badge">Combo ×'+r.combo+'</div>':'')+(r.kind==='game'&&dash?'<div class="progress-track" aria-hidden="true"><span style="left:'+r.position*90/r.total+'%">'+(Number(r.target)===6?'🦊':'💎')+'</span></div>':'')+'<p>'+ (q.ar?rich(q.prompt):escape(q.prompt))+'</p>'+controls+(r.feedback?'<div class="feedback '+(r.correct?'good':'')+'" role="status">'+escape(r.feedback)+'</div>':'')+'</section>';
}
function canvas(value){
 return '<div class="canvas-wrap"><div class="trace-guide" lang="ar" dir="rtl" aria-hidden="true">'+escape(value)+'</div><canvas id="canvas" width="800" height="265" aria-label="Freehand writing area. Use the text alternative if you prefer."></canvas></div><div class="row keypad">'+btn('Undo stroke','undo-stroke','outline small')+btn('Clear canvas','clear-stroke','outline small')+btn('Check my trace','check-trace','small')+'</div><div id="trace-result" class="trace-result" role="status" aria-live="polite"></div><label>Keyboard alternative<input id="typed-ar" lang="ar" dir="rtl" autocomplete="off"></label>';
}
let strokes=[];
function mountCanvas(){
 const c=$('#canvas');
 if(!c)return;
 strokes=[];
 const ctx=c.getContext('2d');
 const point=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height];};
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);strokes.push([point(e)]);paint();});
 c.addEventListener('pointermove',e=>{if(c.hasPointerCapture(e.pointerId)&&strokes.length){strokes.at(-1).push(point(e));paint();}});
 function paint(){
  ctx.clearRect(0,0,c.width,c.height);ctx.strokeStyle='#593e99';ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
  for(const points of strokes){
   ctx.beginPath();ctx.moveTo(...points[0]);
   if(points.length===1){ctx.arc(...points[0],2.5,0,Math.PI*2);ctx.fill();}
   else{for(const p of points.slice(1))ctx.lineTo(...p);ctx.stroke();}
  }
 }
 c.paint=paint;
}
function checkTrace(){
 const c=$('#canvas'),guide=$('.trace-guide'),typed=$('#typed-ar')?.value.trim()||'';
 const list=lessons.flatMap(x=>x.items),item=list[writing.index]||list[0];
 let target=(guide?.textContent||'').trim()||(route==='writing'&&item?item.ar:'');
 const strip=t=>t.normalize('NFKD').replace(/[ً-ٰٟs]/g,'');
 if(!strokes.length){
  if(typed&&target)return strip(typed)===strip(target)?{ok:true,msg:'Correct. What you typed matches the model.'}:{ok:false,msg:'Not quite. Listen again and compare the letters you typed.'};
  throw Error('Trace the model or type your answer first.');
 }
 if(!target)return {ok:true,msg:'Nice writing. Reveal the guide to compare it.'};
 const r=c.getBoundingClientRect(),W=Math.round(r.width),H=Math.round(r.height),sx=W/c.width,sy=H/c.height;
 const cs=getComputedStyle(guide),font=cs.fontSize+' '+cs.fontFamily;
 const mk=()=>{const o=document.createElement('canvas');o.width=W;o.height=H;return o;};
 const px=o=>o.getContext('2d').getImageData(0,0,W,H).data;
 const ink=(w,dx=0,dy=0)=>{const o=mk(),x=o.getContext('2d');x.lineCap='round';x.lineJoin='round';x.lineWidth=w;x.strokeStyle=x.fillStyle='#000';
  for(const pts of strokes){x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a*sx,b*sy):x.moveTo(a*sx,b*sy));if(pts.length===1){x.arc(pts[0][0]*sx,pts[0][1]*sy,w/2,0,7);x.fill();}else x.stroke();}return o;};
 const text=(w,dx,dy)=>{const o=mk(),x=o.getContext('2d');x.font=font;x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.fillStyle=x.strokeStyle='#000';x.lineJoin='round';x.lineWidth=w;if(w)x.strokeText(target,W/2+dx,H/2+dy);x.fillText(target,W/2+dx,H/2+dy);return o;};
 const U=px(ink(7)),UD=px(ink(20));
 let best=null,nU=0;for(let i=3;i<U.length;i+=4)if(U[i]>40)nU++;
 for(let dx=-12;dx<=12;dx+=4)for(let dy=-12;dy<=12;dy+=4){
  const G=px(text(0,dx,dy)),GD=px(text(20,dx,dy));let nG=0,cov=0,hit=0;
  for(let i=3;i<G.length;i+=4){if(G[i]>40){nG++;if(UD[i]>40)cov++;}if(U[i]>40&&GD[i]>40)hit++;}
  const coverage=nG?cov/nG:0,precision=nU?hit/nU:0,score=coverage*0.6+precision*0.4;
  if(!best||score>best.score)best={coverage,precision,score};
 }
 const c1=Math.round(best.coverage*100),p1=Math.round(best.precision*100);
 if(best.coverage>=0.75&&best.precision>=0.7)return {ok:true,msg:'Great trace. You covered '+c1+'% of the letter and stayed on the line.'};
 if(best.coverage<0.75&&best.precision>=0.7)return {ok:false,msg:'Almost. You stayed on the line but missed parts of the letter ('+c1+'% covered). Trace the whole shape.'};
 if(best.precision<0.7&&best.coverage>=0.75)return {ok:false,msg:'Close. You covered the letter, but some strokes went off the guide. Undo and trace more slowly.'};
 return {ok:false,msg:'Not yet. Your trace does not match the guide ('+c1+'% covered, '+p1+'% on the line). Clear and try again.'};
}
const placementPage=()=>'<div id="placement-root"></div>';
function writingPage(){
 const list=lessons.flatMap(x=>x.items),item=list[writing.index]||list[0];
 return intro('Writing Lab','Trace a letter, write a word or try dictation. Compare your work with the guide to check it yourself.')+'<div class="panel activity"><div class="row">'+btn('Tracing','writingmode:trace',writing.dictation?'outline':'subtle')+btn('Dictation','writingmode:dictation',writing.dictation?'subtle':'outline')+btn('Previous exercise','writingprev','outline')+btn('Next exercise','writingnext','outline')+'</div><p>Exercise '+(writing.index+1)+' of '+list.length+'</p>'+(writing.dictation?soundButtons(item.ar)+btn('Reveal guide','reveal-writing','subtle small'):'<p>'+ar(item.ar)+' · '+escape(item.en)+'</p>'+soundButtons(item.ar))+canvas(writing.dictation&&!writing.reveal?'':item.ar)+'<div class="row keypad" aria-label="Arabic keyboard">'+alphabetLetters.map(x=>btn(ar(x),'key:'+encodeURIComponent(x),'outline small')).join('')+btn('Space','key:%20','outline small')+'</div>'+btn('Save self-assessment','save-writing:'+item.id)+'</div>';
}
const lessonGame = lesson=>['maze','dash','snake','blocks','ninja','quest','cross','invaders'][lesson.world]||'maze';
const gameForLesson = lesson=>'arcade/'+lessonGame(lesson)+'/'+lesson.world+'/'+lesson.id;
const assignmentRoute = (value,customId)=>customId?escape(value)+'/classroom/'+encodeURIComponent(customId):/^(arcade|videos)\//.test(value)?escape(value):'lesson/'+escape(value);
function assignmentList(items,withLinks=false){
 return items.length?'<ul class="class-work">'+items.map(item=>'<li><strong>'+escape(item.title)+'</strong><span>'+escape(item.name)+' · '+(item.completed?'Completed':'Pending')+'</span>'+(withLinks?link('Open assignment',assignmentRoute(item.lesson,item.custom?item.id:null),'outline small'):'')+'</li>').join('')+'</ul>':'<p>No assignments yet.</p>';
}
function classroomPage(){
 const joined=demoReturn?demoWorkspace.rooms.filter(room=>demoWorkspace.members.has(room.id)):[];
 return intro('My Classroom','Find work assigned by your Arabic teacher.')+(state.guest||state.role!=='student'
  ?'<section class="panel"><p>Use a school student account to view classroom assignments.</p>'+btn('School sign-in','account')+'</section>'
  :'<section class="panel"><form id="join-form"><label>Classroom joining code<input name="code" required maxlength="20" autocapitalize="characters" spellcheck="false"></label><button class="btn">Join classroom</button></form>'+(demoReturn?'<p>Try the demo class with <strong>ARABIC26</strong>, or use a code made in the Teacher demo in this tab.</p>':'')+(joined.length?'<h3>Joined classrooms</h3><ul>'+joined.map(room=>'<li>'+escape(room.name)+'</li>').join('')+'</ul>':'')+'</section><section class="panel" id="student-assignments"><h2>Assignments</h2>'+assignmentList(assignments,true)+'</section>');
}
function videosPage(){
 if(!args[0]||args[0]==='games')return playZone.page(state,{tab:args[0]==='games'?'arcade':pzTab,cabinets,games,worlds,lessons});
 const lesson=lessons.find(x=>x.id===args[0]);
 if(!lesson)return intro('Story unavailable','Choose another story.')+link('My Classroom','classroom');
 if(video?.id!==lesson.id){
  const saved=state.viewing?.find(x=>x.lesson===lesson.id);
  const start=saved?Math.min(saved.slide,lesson.items.length-1):0;
  video={id:lesson.id,index:start,visited:new Set(saved?JSON.parse(saved.visited):[0]),running:false};
  saveVideoSlide(video.id,start);
 }
 const at=lessons.indexOf(lesson);
 return playZone.story({lesson,world:worlds[lesson.world],video,state:{...state,preview:Boolean(preview)},speed:video.speed??state.profile.videoSpeed??1,helpers:{soundButtons,link,btn},nextLesson:lessons[at+1]||null,gameRoute:gameForLesson(lesson)});
}
function revision(){
 const words=lessons.flatMap(x=>x.items);
 const due=state.mastery.filter(x=>x.due<=Date.now()).sort((a,b)=>b.misses-a.misses);
 return intro('Revision','Revisit difficult words and practise at your own pace.')+'<div class="grid two">'+card('↻','Daily revision mission',due.length+' items due for review. '+(state.mastery.length?'Your practice history guides the mission.':'Study a lesson to personalise future reviews.'),btn('Start revision','start:revision:today'))+card('▤','My Study Materials',state.study.length+' lessons in your learning history.',link('Open materials','materials','subtle'),'mint')+'</div><div class="panel" style="margin-top:16px"><h2>Words to revisit</h2>'+(due.length?due.slice(0,12).map(x=>{const word=words.find(w=>w.id===x.word);return word?'<p>'+ar(word.ar)+' · '+escape(word.en)+'</p>':'';}).join(''):'<p>No words due for review yet.</p>')+'</div>';
}
function progressPage(){
 const stats=[['⚡','Total XP',state.xp],['◇','Gems earned',state.activity.reduce((a,b)=>a+Math.max(0,b.gems),0)],['🔥','Current streak',state.streak+(state.streak===1?' day':' days')],['✦','Longest streak',state.longest+(state.longest===1?' day':' days')],['▤','Lessons completed',state.completed.length],['✓','Words mastered',state.mastery.filter(x=>x.hits>=3).length],['✎','Writing exercises',state.activity.filter(x=>x.kind==='writing').length],['▶','Video checks',state.activity.filter(x=>x.kind==='video').length],['♜','Worlds completed',state.bosses.length]];
 const days=Array.from({length:7},(_,i)=>new Date(Date.now()-(6-i)*86400000));
 return intro('My Progress','See what you’ve learned and find your next practice activity.')+records()+((state.journeys||[]).length?'<section class="panel"><h3>Lesson Arcade results</h3>'+state.journeys.map(x=>'<p>'+escape(lessons.find(l=>l.id===x.lesson)?.title||'Lesson')+' · '+x.score+' points · '+x.accuracy+'% accuracy</p>').join('')+'</section>':'')+'<div class="row keypad">'+link('Progress report','report','outline small')+(state.achievements.some(x=>x[2])?link('Achievement certificate','report/certificate','outline small'):'')+'</div>'+'<div class="grid">'+stats.map(([s,t,n])=>card(s,t,n)).join('')+'</div><div class="grid two" style="margin-top:15px">'+levelPanel()+'<section class="panel"><h3>Last 7 days</h3><p>'+state.completed.length+' of '+lessons.length+' lessons completed</p>'+progress(state.completed.length*100/lessons.length,'Curriculum progress')+'<div class="week">'+days.map(day=>'<span class="day '+(state.days.includes(day.toISOString().slice(0,10))?'done':'')+'" title="'+day.toISOString().slice(0,10)+'">'+day.toLocaleDateString('en',{weekday:'short',timeZone:'UTC'})+'</span>').join('')+'</div></section></div><section class="panel" style="margin-top:15px"><h3>Weekly quest</h3><p>Complete five lessons this week · '+Math.min(state.weeklyCount,5)+' / 5</p>'+progress(state.weeklyCount*20,'Weekly quest')+'</section><div class="panel" style="margin-top:15px"><div class="heading"><h2>Recent activity</h2><a href="#materials">My Study Materials</a></div>'+(state.activity.filter(x=>x.kind!=='answer').slice(0,12).map(x=>'<p>'+escape(lessons.find(l=>l.id===x.target)?.title||(['game','boss'].includes(x.kind)?(x.kind==='game'?games[x.target]?.[0]:worlds[x.target]?.[0]):null)||x.kind)+' · '+x.at.slice(0,10)+(x.score===null?'':' · '+x.score+'%')+'</p>').join('')||'<p>Your completed activities will appear here.</p>')+link('Review difficult words','revision','subtle small')+'</div><section class="panel" style="margin-top:15px"><h3>Classroom leaderboards</h3><div id="class-rankings"><p>Loading classroom rankings…</p></div></section>';
}
function materials(){
 const list=state.study.map(x=>({...x,entry:lessons.find(l=>l.id===x.lesson)})).filter(x=>x.entry).filter(x=>(!filters.world||String(x.entry.world)===filters.world)&&(!filters.status||(state.completed.includes(x.lesson)?'Completed':'In progress')===filters.status));
 return intro('My Study Materials','Reopen any lesson you’ve studied.')+'<form id="filters" class="panel row"><label>Category<select name="world"><option value="">All worlds</option>'+worlds.map((x,i)=>'<option value="'+i+'" '+(filters.world===String(i)?'selected':'')+'>'+x[0]+'</option>').join('')+'</select></label><label>Status<select name="status"><option value="">Any status</option>'+opts(['Completed','In progress'],filters.status)+'</select></label><button class="btn subtle">Apply filters</button></form><div class="grid" style="margin-top:15px">'+(list.map(({entry,at,lesson})=>card('▤',escape(entry.title),worlds[entry.world][0]+' · '+(state.completed.includes(lesson)?'Completed':'In progress')+' · '+at.slice(0,10),link('Reopen lesson','lesson/'+lesson,'subtle small'))).join('')||'<p>No lessons match these filters.</p>')+'</div>';
}
function rewards(){
 return intro('Rewards','Spend earned LUGHA Gems on your favourite cosmetics. Balance '+state.gems+' gems.')+'<div class="grid">'+cosmetics.map(([title,cost,symbol],i)=>card(symbol,title,state.profile.equipped===i?'Equipped':state.inventory.includes(i)?'Owned':cost+' gems',state.profile.equipped===i?'':(!state.inventory.includes(i)&&state.gems<cost?'<button type="button" class="btn subtle small" disabled>Need '+(cost-state.gems)+' more gems</button>':btn(state.inventory.includes(i)?'Equip':'Unlock and equip','shop:'+i,'subtle small')))).join('')+'</div><h2 style="margin:21px 0 12px">Achievements</h2><div class="grid">'+state.achievements.map(([title,description,done])=>card('<span class="badge '+(done?'celebrate':'disabled-badge')+'">'+(done?'🏅':'☆')+'</span>',title,description+' · '+(done?'Earned':'Locked'))).join('')+'</div>';
}
const parentNavigation=[
 ['parent','Overview','home'],
 ['parent/progress','Learning Progress','chart'],
 ['parent/assignments','Assignments','pen'],
 ['parent/arcade','Arcade Results','game'],
 ['parent/activity','Recent Activity','revision']
];
function parentPage(){
 if(state.role!=='parent')return intro('Family progress','Sign in with an authorised parent account.')+btn('School sign-in','account');
 const children=parentChildren;
 const child=children.find(item=>item.id===parentChild)||children[0];
 const header=portalHeader('parent','Parent Portal','Follow your child’s learning journey.');
 if(!child)return header+'<section class="panel"><p>No linked students are available.</p></section>';
 const learner='<section class="panel family-learner"><div>'+icon('spark')+'<div><h2>'+escape(child.name)+'</h2><p>'+escape(child.grade||'Linked learner')+'</p></div></div><label>Viewing learner<select id="parent-child">'+children.map(item=>'<option value="'+escape(item.id)+'" '+(item.id===child.id?'selected':'')+'>'+escape(item.name)+'</option>').join('')+'</select></label></section>';
 const progressPanel='<section class="panel"><h2>Learning Progress</h2><p>'+child.lessons+' of '+child.total+' lessons completed</p>'+progress(child.total?100*child.lessons/child.total:0,'Curriculum progress')+'<p>'+escape(child.recommendation)+'</p></section>';
 const assignmentsPanel='<section class="panel"><h2>Assignments</h2>'+assignmentList(child.assignments||[])+'</section>';
 const recordsPanel='<section class="panel"><h2>Arcade Results</h2>'+(child.games.map(item=>'<p>'+escape(cabinets[item.game]?.title||item.game)+' · '+item.score+' points · '+item.accuracy+'% accuracy</p>').join('')||'<p>No completed Arcade rounds yet.</p>')+'</section>';
 const activityPanel='<section class="panel"><h2>Recent Activity</h2>'+(child.recent.map(entry=>'<p>'+escape(lessons.find(item=>item.id===entry.target)?.title||cabinets[entry.target]?.title||entry.kind)+' · '+escape(entry.at.slice(0,10))+'</p>').join('')||'<p>No activity yet.</p>')+'</section>';
 const sections={progress:progressPanel,assignments:assignmentsPanel,arcade:recordsPanel,activity:activityPanel};
 const overview='<div class="grid family-metrics">'+card('▤','Lessons',child.lessons)+card('▶','Story checks',child.videos)+card('✦','XP',child.xp)+'</div><div class="grid two">'+progressPanel+assignmentsPanel+recordsPanel+activityPanel+'</div>';
 return header+'<div id="family-content" class="stack">'+learner+(Object.hasOwn(sections,args[0])?sections[args[0]]:overview)+'</div>';
}
function gradeField(p,onboarding){
 const set=Boolean(p.grade),locked=Boolean(p.gradeLocked)||set,level=escape(tierFor(p).name)+' level';
 const note=p.gradeLocked?'Set by your school · '+level:set?'Your grade belongs to your account, so your lessons and games always match it. Ask your teacher or school administrator to change it. · '+level:'Choose your grade once. It sets how challenging your lessons and games are, and you cannot change it later yourself.';
 return '<label>Grade<select name="grade" aria-describedby="grade-note" '+(locked?'disabled':onboarding?'required':'')+'>'+(set?'':'<option value="">Choose your grade…</option>')+opts(GRADES,set?p.grade:'')+'</select><small id="grade-note" class="meta">'+note+'</small></label>';
}
function preferenceForm(onboarding=false){
 const p=state.profile,staff=state.role!=='student';
 const select=(title,name,values)=>'<label>'+title+'<select name="'+name+'">'+opts(values,String(p[name]))+'</select></label>';
 const number=(title,name,min,max,step)=>'<label>'+title+'<input type="number" name="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+(p[name]??1)+'"></label>';
 const check=(title,name)=>'<label class="check"><input type="checkbox" name="'+name+'" '+(p[name]?'checked':'')+'>'+title+'</label>';
 return '<form id="preferences"><label>Display name<input name="name" maxlength="32" required value="'+escape(p.name)+'"></label><div class="grid two">'+(staff?'':select('Arabic proficiency','level',['Complete Beginner','Beginner','Intermediate','Advanced'])+gradeField(p,onboarding)+select('Daily target (minutes)','minutes',['5','10','15','20']))+(onboarding?'':select('Reading layout','mode',['Normal','Special','Dyslexia']))+select('Colour theme','theme',['Light','Dark','Cream','High contrast'])+select('Avatar','avatar',['🦊','🌟','🌙','🐪','🌵'])+'</div>'+(staff?'':'<label>Learning goal<input name="goal" maxlength="80" value="'+escape(p.goal)+'"></label>')+(!onboarding?'<h3>Accessibility</h3><div class="grid two">'+number('English text size (%)','english',85,145,1)+number('Arabic text size (%)','arabic',85,175,1)+number('Line spacing','spacing',1.3,2.3,.05)+number('Speech speed','speed',.5,1.25,.05)+'<label>Arabic voice<select id="arabic-voice" name="arabicVoice" aria-describedby="arabic-voice-status"></select></label>'+number('Video pace','videoSpeed',.5,1.5,.25)+'</div><p id="arabic-voice-status" class="meta" role="status"></p>'+check('Reduce motion','motion')+check('Use a clearer reading font','readingFont')+check('Simplify navigation and reduce visual clutter','simplified')+check('Speak activity instructions when possible','audioInstructions')+check('Play answer sounds','sound')+(staff?'':check('Share an anonymous alias and XP in enabled classrooms','leaderboard')):'')+'<button class="btn">'+(onboarding?'Start my adventure':'Save preferences')+'</button></form>';
}
function refreshVoiceList(){
 const select=$('#arabic-voice');
 if(!select)return;
 const available=speech.voices('ar'),selected=select.dataset.loaded?select.value:state.profile.arabicVoice||'';
 select.replaceChildren(new Option('Automatic Arabic voice',''));
 for(const voice of available)select.append(new Option(voice.name+' ('+voice.lang+')',voice.voiceURI));
 if(selected&&!available.some(voice=>voice.voiceURI===selected))select.append(new Option('Saved voice unavailable on this device',selected));
 select.value=selected;select.dataset.loaded="true";
 const status=$('#arabic-voice-status');
 if(status)status.textContent=available.length?'Choose from the Arabic voices installed on this device.':'No Arabic voices detected. Install one in your device settings to use generated speech.';
}
function settingsPage(){
 const staff=state.role!=='student';
 return intro('Settings',staff?'Choose how LUGHA looks and reads for you.':'Make LUGHA work the way you learn best.')+'<div class="grid two"><section class="panel">'+(!staff&&!state.profile.onboarded?btn('Open guided setup','onboarding','subtle small')+'<p></p>':'')+preferenceForm()+(staff?'':'<p></p>'+btn('Take optional placement quiz','start:placement:quiz','outline small'))+'</section><div class="stack"><section class="panel"><h3>Account</h3><p>'+(state.guest?'Use a school-assigned account to keep your learning history.':'Your learning history is saved to your account.')+'</p><div class="row">'+(state.guest?btn('School sign-in','account'):btn('Sign out','logout','outline'))+'</div></section>'+(staff?'':'<section class="panel"><h3>Classroom</h3><p>Enter the joining code provided by your teacher.</p><form id="join-form"><label>Joining code<input name="code" required maxlength="20"></label><button class="btn subtle">Join classroom</button></form>'+(assignments.length?'<h3>Assignments</h3>'+assignments.map(x=>'<p>'+escape(x.title)+' · '+escape(x.name)+' '+link('Open assignment',assignmentRoute(x.lesson,x.custom?x.id:null),'outline small')+'</p>').join(''):'')+'</section>')+'</div></div>';
}
const conversationTopics=[...tutorTopics,...roleplayTopics];
function tutorAvatar(){
 return '<svg viewBox="0 0 200 220" aria-hidden="true" focusable="false" class="layla-face"><path d="M22 216q7-39 49-49h58q42 10 49 49z" fill="#005baa"/><path d="M56 135q-19-12-14-46C42 53 64 27 100 27s58 26 58 62q5 34-14 46l8 45H48z" fill="#213653"/><path d="M83 151h34v32q-17 19-34 0z" fill="#bd7b58"/><ellipse cx="100" cy="103" rx="43" ry="54" fill="#dfa17c"/><path d="M55 96q-2-49 45-51 39 0 45 42-24-10-35-28-15 30-55 37z" fill="#213653"/><g class="layla-eyes" fill="#243149"><circle cx="81" cy="105" r="4"/><circle cx="119" cy="105" r="4"/></g><path d="M100 105l-4 14h7" fill="none" stroke="#b97452" stroke-width="2" stroke-linecap="round"/><path class="layla-smile" d="M87 131q13 13 26 0" fill="none" stroke="#82454a" stroke-width="3" stroke-linecap="round"/><ellipse class="layla-mouth" cx="100" cy="135" rx="10" ry="6" fill="#82454a"/><path d="M76 183l24 26 24-26-7-13q-17 20-34 0z" fill="#55c7ef"/></svg>';
}
function tutorCard(turn){
 const arabic=turn.sample||turn.text.match(/[\p{Script=Arabic}\p{M}]+(?:[\s،؟]+[\p{Script=Arabic}\p{M}]+)*/gu)?.join('، ');
 return escape(turn.text)+(arabic&&turn.role!=='user'?'<div class="tutor-example">'+(turn.sample?ar(turn.sample):'')+(turn.transliteration?'<span>'+escape(turn.transliteration)+'</span>':'')+(turn.translation?'<span>'+escape(turn.translation)+'</span>':'')+soundButtons(arabic,'Listen to response')+'</div>':'');
}
function tutorPage(){
 const enabled=state.ai&&!state.guest&&state.role==='student';
 const active=tutor.topic!==null;
 const topic=active?conversationTopics[tutor.topic]:null;
 const transcript=tutor.history.map(turn=>'<div class="bubble '+(turn.role==='user'?'user':'')+'" dir="auto"><strong>'+(turn.role==='user'?'You':'Layla')+'</strong> '+tutorCard(turn)+'</div>').join('');
 return intro('AI Arabic Tutor','Practise everyday Arabic with Layla.')+
 '<div class="tutor-studio"><section class="panel tutor-stage"><div class="heading"><h2>Layla</h2><span class="chip">'+(tutor.ai?'AI conversation':'Guided practice')+'</span></div><div class="layla" role="img" aria-label="Animated portrait of Layla">'+tutorAvatar()+'</div><p id="tutor-status" role="status">'+(active?'Ready to practise':'Choose a conversation topic')+'</p><div class="row tutor-voice">'+(active?btn('Use microphone','mic')+btn('Replay audio','tutorreplay','outline small')+btn('Pause or resume','pause','outline small')+btn('Stop audio','tutorstop','outline small'):'')+'</div><p class="meta">Arabic audio uses your device’s voice, or a built-in voice when your device has none. Microphone transcription may use your browser’s speech service.</p></section>'+
 '<section class="panel tutor-session"><div class="heading"><h2>Conversation topic</h2>'+(active?btn('Change topic','endtutor','outline small'):'')+'</div>'+
 (active?'<h3>'+escape(topic.title)+'</h3><p>'+escape(topic.description)+'</p><div class="row tutor-prompts">'+topic.prompts.map(([prompt],i)=>btn(escape(prompt),'tutorprompt:'+i,'subtle small')).join('')+'</div>':
 '<div class="tutor-topics">'+tutorTopics.map((item,i)=>btn('<span aria-hidden="true">'+item.icon+'</span><strong>'+escape(item.title)+'</strong><small>'+escape(item.description)+'</small>','tutortopic:'+i,'outline tutor-topic')).join('')+'</div><details class="tutor-transcript"><summary>More roleplay scenarios</summary><div class="row tutor-prompts">'+roleplayTopics.map((item,i)=>btn(escape(item.title),'tutortopic:'+(i+tutorTopics.length),'outline small')).join('')+'</div></details>')+
 (active?'<div class="chat" role="log" aria-label="Live captions">'+transcript+'</div><form id="chat-form"><label>Type or review your reply<input id="tutor-input" name="message" dir="auto" placeholder="Type or speak…" maxlength="600" required></label><button class="btn">Send</button></form><details class="tutor-transcript"><summary>Full session transcript</summary>'+transcript+'</details>':'')+
 '<div class="row tutor-mode">'+(enabled?(active?btn(tutor.ai?'Use guided practice':'Use AI conversation',tutor.ai?'guided':'tutorai','outline small'):'<p>Choose a topic, then switch to an AI conversation if you want to ask your own questions.</p>'):'<p>Guided Practice uses prepared examples. AI conversation requires a configured Gemini key and a signed-in student account.</p>')+'</div></section></div>';
}
function selectTutorTopic(index,ai=false){
 const topic=conversationTopics[index];
 if(!topic)return;
 stopAudio();recognition?.abort();
 tutor={topic:index,history:[{role:'model',...topic.opening}],ai};
 render();
 speak(topic.opening.sample,'ar',true);
}
async function sendTutor(message,submit){
 const session=tutor, topic=conversationTopics[session.topic];
 const text=message.trim();
 if(!topic||!text)return;
 const history=[...session.history,{role:'user',text}];
 if(submit){submit.disabled=true;submit.textContent='Waiting for Layla…';}
 const status=document.getElementById('tutor-status');
 if(status)status.textContent=session.ai?'Layla is preparing a response…':'Getting the next example…';
 try{
  const card=session.ai?await api('tutor',{topic:session.topic<tutorTopics.length?session.topic:undefined,scene:session.topic>=tutorTopics.length?session.topic-tutorTopics.length:undefined,history}).then(data=>({text:data.reply,sample:data.arabic,transliteration:data.transliteration,translation:data.translation})):guidedReply(topic,text);
  if(tutor!==session||route!=='tutor')return;
  session.history=[...history,{role:'model',...card}];
  render();
  document.querySelector('.chat')?.lastElementChild?.scrollIntoView({block:'nearest'});
  document.getElementById('tutor-input')?.focus({preventScroll:true});
  if(card.sample)speak(card.sample,'ar',true);
 }finally{
  if(status?.isConnected)status.textContent='Ready to practise';
  if(submit){submit.disabled=false;submit.textContent='Send';}
 }
}
function portalHeader(role,title,description){
 return '<section class="portal-heading portal-'+role+'">'+icon(role==='teacher'?'pen':role==='parent'?'chart':'map')+'<div>'+intro(title,description)+'</div></section>';
}
function teacherPage(){
 return portalHeader('teacher','Teacher Portal','Organise classrooms, assign activities and review participation.')+'<div class="grid two"><section class="panel"><h2>Create a classroom</h2><form id="class-create"><label>Classroom name<input name="name" maxlength="60" required></label><button class="btn">Create classroom</button></form></section><section class="panel"><h2>My Classrooms</h2><div id="class-list"><p>Loading classrooms…</p></div></section></div><div id="class-detail"></div>';
}
async function loadClasses(){
 const rooms=await api('classrooms');
 if(!$('#class-list'))return;
 $('#class-list').innerHTML=rooms.length?rooms.map(x=>'<p>'+escape(x.name)+' '+btn('Open','room:'+x.id,'outline small')+'</p>').join(''):'<p>You have no classrooms yet.</p>';
}
const ago=iso=>{if(!iso)return 'No activity yet';const d=Math.floor((Date.now()-new Date(iso))/864e5);return d<=0?'Today':d===1?'Yesterday':d+' days ago';};
function progressPanel(room,p){
 const a=p.average,stat=(label,value,note)=>'<div class="stat-card"><strong>'+value+'</strong><span>'+label+'</span>'+(note?'<small>'+note+'</small>':'')+'</div>';
 if(!p.students.length)return '<section class="panel" style="margin-top:14px"><h3>Student progress</h3><p>No students have joined this classroom yet. Share the join code <strong>'+escape(room)+'</strong>.</p></section>';
 const rows=p.students.map(s=>'<tr class="'+(!s.latest||ago(s.latest)!=='Today'&&Date.now()-new Date(s.latest)>6048e5?'needs-attention':'')+'"><td>'+escape(s.name)+'</td><td>'+escape(s.grade||'')+'</td><td>'+s.xp+'</td><td>'+s.lessons+'</td><td>'+s.games+'</td><td>'+(s.score===null?'—':s.score+'%')+'</td><td>'+s.days7+'/7</td><td>'+ago(s.latest)+'</td><td>'+btn('Details','student:'+room+':'+s.uid,'outline small')+'</td></tr>').join('');
 return '<section class="panel" style="margin-top:14px"><h3>Student progress</h3><div class="stat-row">'+stat('Students',a.count)+stat('Average XP',a.xp)+stat('Average lessons done',a.lessons)+stat('Average games played',a.games)+stat('Average score',a.score===null?'—':a.score+'%','on lessons and games')+stat('Active this week',a.active7+' of '+a.count,a.needAttention?a.needAttention+' not active in 7 days':'everyone is active')+'</div><div class="table-wrap"><table><thead><tr><th>Student</th><th>Grade</th><th>XP</th><th>Lessons</th><th>Games</th><th>Avg score</th><th>Active days</th><th>Last active</th><th></th></tr></thead><tbody>'+rows+'<tr class="class-average"><td><strong>Class average</strong></td><td></td><td><strong>'+a.xp+'</strong></td><td><strong>'+a.lessons+'</strong></td><td><strong>'+a.games+'</strong></td><td><strong>'+(a.score===null?'—':a.score+'%')+'</strong></td><td><strong>'+a.days7+'/7</strong></td><td></td><td></td></tr></tbody></table></div><div id="student-detail" aria-live="polite"></div></section>';
}
async function showStudent(room,uid){
 const node=$('#student-detail');if(!node)return;
 const rows=await api('classroom/student',{room,uid});
 const label={lesson:'Lesson',boss:'Boss quiz',game:'Game',arcade:'Game / activity',video:'Video',writing:'Writing',revision:'Revision',quiz:'Perfect quiz',quest:'Daily quest',weekly:'Weekly goal'};
 node.innerHTML='<h4>Recent activity</h4>'+(rows.length?'<div class="table-wrap"><table><thead><tr><th>When</th><th>What</th><th>XP</th><th>Score</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+escape(String(r.at).slice(0,10))+'</td><td>'+escape(label[r.kind]||r.kind)+' · '+escape(String(r.target).slice(0,40))+'</td><td>'+r.xp+'</td><td>'+(r.score==null?'—':r.score+'%')+'</td></tr>').join('')+'</tbody></table></div>':'<p>No activity yet.</p>');
}
async function showRoom(room){
 const [report,rooms,classWork,learners,progress]=await Promise.all([api('classroom/report',{room}),api('classrooms'),api('classroom/assignments',{room}),api('classroom/learning',{room}),api('classroom/progress',{room})]);
 const visible=rooms.find(x=>x.id===room)?.visible;
 const node=$('#class-detail');
 if(!node)return;
 node.innerHTML='<div class="panel" style="margin-top:14px"><h2>Classroom report</h2><p>Join code <strong>'+escape(room)+'</strong></p><form id="assign-form"><input type="hidden" name="room" value="'+escape(room)+'"><label>Assignment name<input name="title" maxlength="80"></label><label>Lesson, video or arcade mission<select name="lesson">'+lessons.map(x=>'<option value="'+x.id+'">'+escape(x.title)+'</option>').join('') +lessons.map(x=>'<option value="videos/'+x.id+'">Video · '+escape(x.title)+'</option>').join('') +Object.entries(cabinets).map(([key,g])=>'<option value="arcade/'+key+'">'+g.title+'</option>').join('')+'</select></label><button class="btn">Assign activity</button></form><div class="table-wrap"><table><thead><tr><th>Learner alias</th><th>XP</th><th>Lessons</th></tr></thead><tbody>'+report.map(x=>'<tr><td>'+escape(x.alias)+'</td><td>'+x.xp+'</td><td>'+x.lessons+'</td></tr>').join('')+'</tbody></table></div><h3>Assignment completion</h3>'+(classWork.map(x=>'<p>'+escape(x.title)+' · '+x.completed+' / '+x.assigned+' learners</p>').join('')||'<p>No assignments yet.</p>')+btn('Export CSV','export:'+room,'outline small')+' '+btn(visible?'Hide classroom leaderboard':'Enable classroom leaderboard','visibility:'+room+':'+(visible?'no':'yes'),'outline small')+'</div>';
 node.insertAdjacentHTML('beforeend',progressPanel(room,progress));
 node.insertAdjacentHTML('beforeend','<section class="panel" style="margin-top:14px"><h3>Classroom learning overview</h3><label>Find a learner<input id="learner-filter" type="search"></label><div id="learner-list">'+(learners.map(row=>'<article class="panel" data-learner="'+escape(row.name.toLowerCase())+'"><h3>'+escape(row.name)+'</h3><p>'+escape(row.grade||'')+' · '+row.lessons+' lessons · '+row.games+' games</p><p>'+escape(row.latest?'Last activity '+row.latest.slice(0,10):'No activity yet')+'</p>'+(row.accommodations.length?'<details><summary>Authorised teaching accommodations</summary><p>'+escape(row.accommodations.join(', '))+'</p></details>':'')+'</article>').join('')||'<p>No enrolled learners yet.</p>')+'</div></section>');
 if(!demoReturn)node.insertAdjacentHTML('beforeend','<section class="panel classroom-builder"><h3>Arcade Question Builder</h3><form id="arcade-assign-form"><input type="hidden" name="room" value="'+escape(room)+'"><label>Challenge title<input name="title" maxlength="80" required></label><label>Arcade game<select name="game">'+Object.entries(cabinets).map(([key,game])=>'<option value="'+key+'">'+escape(game.title)+'</option>').join('')+'</select></label><label>Questions<textarea name="questions" required maxlength="8000" aria-describedby="arcade-author-help"></textarea></label><p id="arcade-author-help">Add one question per line, using vertical bars: Prompt | Correct answer | Alternative | Alternative. You can add a third alternative.</p><button class="btn">Assign Arcade challenge</button></form></section>');
 node.querySelector('#learner-filter').addEventListener('input',event=>{
  const term=event.currentTarget.value.trim().toLowerCase();
  node.querySelectorAll('[data-learner]').forEach(item=>{item.hidden=!item.dataset.learner.includes(term);});
 });
}
function renderSchoolAdmin(data){
 const host=document.getElementById('school-admin-workspace');
 if(!host)return;
 if(!data){host.innerHTML='<p>Connect Supabase to use school account management.</p>';return;}
 const options=role=>data.accounts.filter(x=>!role||x.role===role).map(x=>'<option value="'+escape(x.id)+'">'+escape(x.email)+' · '+escape(x.role)+'</option>').join('');
 const select=(name,title,role)=>'<label>'+title+'<select name="'+name+'" required><option value="">Choose…</option>'+options(role)+'</select></label>';
 const rooms='<label>Classroom<select name="room" required><option value="">Choose…</option>'+data.classes.map(x=>'<option value="'+escape(x.id)+'">'+escape(x.name)+'</option>').join('')+'</select></label>';
 const form=(title,action,fields)=>'<details class="panel"><summary>'+title+'</summary><form class="school-admin-form"><input type="hidden" name="action" value="'+action+'">'+fields+'<button class="btn">Save</button></form></details>';
 const role='<label>Role<select name="role"><option value="student">Student</option><option value="parent">Parent</option><option value="teacher">Teacher</option></select></label>';
 const support=['largeText','reducedMotion','audioInstructions','shortSteps','untimed'].map((key,i)=>'<label class="check"><input type="checkbox" name="support-'+key+'">'+['Larger text','Reduced motion','Audio instructions','Short steps','Untimed games'][i]+'</label>').join('');
 host.innerHTML='<div class="grid two">'+card('✦','Learning activity',data.stats.activities)+card('▤','Completed lessons',data.stats.lessons)+'</div><div class="grid two" style="margin:12px 0">'+
 (!state.demo?form('Create account','create-account','<label>Name<input name="name" required></label><label>Email<input type="email" name="email" required></label>'+role+'<label>Temporary password<input name="password" type="password" autocomplete="new-password" minlength="12" required></label>'):'')+
 form('Change account role','change-role',select('uid','Account')+role)+form('Deactivate account','disable-account',select('uid','Account'))+
 form('Reactivate account','activate-account',select('uid','Account'))+form('Create class','create-class',select('uid','Teacher','teacher')+'<label>Class name<input name="name" required></label>')+
 form('Assign teacher','assign-teacher',rooms+select('uid','Teacher','teacher'))+form('Enrol student','enrol-student',rooms+select('uid','Student','student'))+
 form('Link parent','link-parent',select('parent','Parent','parent')+select('uid','Student','student'))+
 form('Learning accommodations','save-student',select('uid','Student','student')+'<label>Grade<input name="grade"></label><label>Arabic proficiency<select name="level">'+opts(['Complete Beginner','Beginner','Intermediate','Advanced'],'Beginner')+'</select></label>'+support)+
 '</div><section class="panel"><h3>Recent administrative changes</h3>'+(data.events.map(x=>'<p>'+escape(x.action.replaceAll('-',' '))+' · '+escape(String(x.created_at).slice(0,10))+'</p>').join('')||'<p>No changes recorded yet.</p>')+'</section>';
}
function adminPage(){
 return '<p>'+link('Open Course Studio','studio','btn')+'</p><div id="admin-root" class="tb-host"></div><details class="panel admin-tools"><summary>School tools: accounts, lessons and grades</summary>'+intro('Content Studio','Manage school accounts, classes and Arabic learning materials.')+'<section id="school-admin-workspace" aria-label="School administration"><p>Loading school accounts…</p></section>'+'<section class="panel"><form id="content-form"><label>Edit a lesson<select name="existing" id="existing"><option value="">New lesson</option>'+lessons.map(x=>'<option value="'+x.id+'">'+escape(x.title)+'</option>').join('')+'</select></label><label>Lesson name<input name="title" required maxlength="120"></label><label>World<select name="world">'+worlds.map((x,i)=>'<option value="'+i+'">'+x[0]+'</option>').join('')+'</select></label><label>Vocabulary (one line per item, using Arabic | English | transliteration)<textarea required name="items"></textarea></label><button class="btn">Save lesson</button></form><div id="accounts"></div></section><section class="panel"><h2>Student grade</h2><p class="meta">A student’s grade sets the difficulty of their lessons and games, and students cannot change it themselves. Grades set by a school record always take priority.</p><form id="grade-form"><label>Student email<input name="email" type="email" required maxlength="254" autocomplete="off"></label><label>Grade<select name="grade">'+opts(GRADES,DEFAULT_GRADE)+'</select></label><button class="btn">Set grade</button></form></section></details>';
}
const signInRoles=[['student','Student','home','Learn and practise Arabic'],['teacher','Teacher','video','Teach and assign work'],['admin','Admin','settings','Manage the school']];
const adminSignIn=['admin','Administrator','settings','Manage the school workspace'];
const dashboards={parent:'parent',teacher:'teacher',admin:'admin'};
function account(){location.hash='login/'+signInRole;}
function loginPage(){
 const recovering=route==='recover';
 const mode=recovering?'reset':args[0]==='forgot'?'forgot':'login';
 const role=signInRoles.find(item=>item[0]===args[0])||signInRoles[0];
 if(mode==='login')signInRole=role[0];
 const credentials=demoCredentials[role[0]];
 const logo=schoolLogo();
 return '<section class="identity-layout identity-panel" aria-labelledby="identity-title"><div class="identity-strip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="identity-intro"><div class="identity-mark" aria-hidden="true"><span lang="ar">ل</span></div>'+logo+'<h1 id="identity-title">'+(mode==='forgot'?'Reset your password':mode==='reset'?'Choose a new password':'Welcome back')+'</h1><p>'+(mode==='login'?'Sign in to keep learning Arabic.':'Play. Learn. Connect.')+'</p></div>'+
 (mode==='login'?(false?'':'<nav class="identity-roles" aria-label="School sign-in roles">'+signInRoles.map(([id,title])=>'<a href="#login/'+id+'" class="identity-role '+(role[0]===id?'selected':'')+'" '+(role[0]===id?'aria-current="page"':'')+'>'+(role[0]===id?'<span class="identity-pill" aria-hidden="true"></span>':'')+'<span class="identity-label" style="view-transition-name:identity-tab-'+id+'">'+title+' Login</span></a>').join('')+'</nav>'):'')+
 '<div class="identity-body"><form id="account-form"><input type="hidden" name="role" value="'+role[0]+'"><input type="hidden" name="mode" value="'+mode+'">'+
 (mode!=='reset'?'<label>'+(mode==='forgot'?'School email':'Username')+'<input name="username" type="'+(mode==='forgot'?'email':'text')+'" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="254" required></label>':'')+
 (mode!=='forgot'?'<div class="identity-password"><label>'+(mode==='reset'?'New password':'Password')+'<input id="school-password" name="password" type="password" minlength="'+(mode==='reset'?12:10)+'" maxlength="128" autocomplete="'+(mode==='reset'?'new-password':'current-password')+'" required></label>'+btn('Show password','showpassword','outline small')+'</div>':'')+
 (mode==='login'?'<label class="check"><input name="remember" type="checkbox">Remember me on this device</label>':'')+
 '<p id="identity-error" role="alert" hidden></p><button class="btn identity-submit">'+(mode==='forgot'?'Send reset link':mode==='reset'?'Update password':gsgIcon('log-in',18)+' Sign In')+'</button></form>'+
 (mode==='login'?(canRecover?'<p><a href="#login/forgot">Forgot password?</a></p>':'<p class="meta">Forgot your password? Ask your school administrator to reset it.</p>'):'<p><a href="#login/'+signInRole+'">Back to sign-in</a></p>')+
 (mode==='login'?'<div id="google-signin" class="google-signin" hidden></div>':'')+
 (role[0]==='student'?'<div class="identity-divider">or explore at your pace</div>'+link('Continue as Guest <span aria-hidden="true">→</span>','placement','outline identity-guest'):'')+
 (mode==='login'&&credentials&&!demoReturn?'<p class="identity-status"><strong>'+role[1]+' demo</strong><br>Username <code>'+credentials[0]+'</code><br>Password <code>'+credentials[1]+'</code></p>':'')+
 (preview&&!demoReturn?'<p class="identity-status" role="status">School accounts are temporarily unavailable.</p>':'')+'<p class="identity-note">Learners, teachers and administrators each sign in with their own account.'+(role[0]==='student'?' Learning on your own? Continue as a guest and take the level test.':'')+'</p></div></section>';
}
function onboarding(){
 dialog.innerHTML='<div class="heading"><h2>Set up your adventure</h2>'+btn('Close','closedialog','outline small')+'</div><p>Choose the way you want to learn. You can change these preferences later.</p>'+preferenceForm(true);
 if(!dialog.open)dialog.showModal();
}
function learnPage(){
 return intro('Learn Arabic','Study vocabulary and complete practice, world by world.')+'<div class="panel world-list">'+worlds.map(worldRow).join('')+'</div>';
}
function studioPage(){
 return '<div id="studio-root" class="tb-host"></div>';
}
function learnHome(){
 return teach.host('');
}
function teachPage(){
 return teach.host(args[0],args[1]);
}
function callPage(){
 return '<div id="call-root" class="call-host"></div>';
}
function adventurePage(){
 return '<div id="quest-root" class="quest-host"></div>';
}
function gardensPage(){
 return '<section class="panel garden-panel">'+link('Back to Adventure','adventure','outline small')+'<div class="heading"><h1>Greeting Gardens</h1><strong id="garden-counter"></strong></div><p>Collect all three Arabic phrases to open the garden gate. Use the arrow keys or A and D to move, and Up or Space to jump. You can jump again in the air.</p>'+
 '<div class="garden-stage"><canvas id="garden-canvas" tabindex="0" aria-label="Greeting Gardens side-scrolling practice course"></canvas></div>'+
 '<div class="pad garden-controls" aria-label="Adventure controls"><button class="btn subtle" data-garden-control="left" aria-label="Move left">←</button><button class="btn subtle" data-garden-control="right" aria-label="Move right">→</button><button class="btn" data-garden-control="jump">Jump</button><button class="btn outline" id="garden-pause">Pause</button><button class="btn outline" id="garden-restart">Restart</button></div>'+
 '<div class="garden-caption"><bdi id="garden-phrase" lang="ar" dir="rtl" class="ar"></bdi><span id="garden-translation"></span><button class="btn outline small" id="garden-audio" disabled>Hear Arabic</button><button class="btn outline small" id="garden-audio-slow" disabled>Replay slowly</button></div>'+
 '<p role="status" id="garden-status">Find the three greeting phrases.</p><section id="garden-finish" class="panel" hidden><h2>Greeting Gardens complete</h2><p>You collected all three greeting phrases and reached the gate.</p>'+link('Return to Adventure','adventure','outline')+'</section><p class="meta">Practice progress lasts while this level is open.</p></section>';
}
function render(){
 claimStorage();
 if(!state)return;
 document.body.toggleAttribute('data-identity',route==='login'||route==='recover');
 { const open=route==='lesson'?lessons.find(x=>x.id===args[0]):null; document.body.toggleAttribute('data-lesson',Boolean(open&&unlocked(open.world))); }
 apply();chrome();engage.celebrate(state);
 if(route!=='friends'){friendsData=null;friendQuery='';friendResults=undefined;}
 const views={home:state.role==='parent'?parentPage:state.role==='teacher'?teacherPage:state.role==='student'?learnHome:home,friends:()=>engage.friendsPage(state,friendsData,{q:friendQuery,results:friendResults}),learn:learnPage,adventure:adventurePage,call:callPage,teach:teachPage,studio:state.role==='admin'?studioPage:null,gardens:gardensPage,world:worldPage,lesson:lessonPage,game:gamePage,arcade:arcadePage,about,report,login:loginPage,recover:loginPage,activity:activityPage,tutor:tutorPage,writing:writingPage,placement:placementPage,rewards:()=>'<div id="rewards-root">'+rewardsPage(state)+'</div>',classroom:classroomPage,videos:videosPage,revision,progress:progressPage,materials,settings:settingsPage,parent:parentPage,teacher:state.role==='teacher'?teacherPage:null,admin:state.role==='admin'?adminPage:null,more:()=>intro('Explore LUGHA','Find a learning activity or manage your account.')+'<div class="grid two">'+nav.concat(state.role==='parent'?[['parent','Family progress','chart']]:state.role==='teacher'?[['teacher','Classrooms','chart']]:state.role==='admin'?[['admin','Content Studio','pen']]:[]).map(([url,title,symbol])=>link(icon(symbol)+' '+title,url,'outline')).join('')+'</div>'};
 disposeArcade();
 const demoBanner=state.demo?'<aside class="panel preview-banner"><strong>Demonstration account</strong><span>'+(demoReturn?'Practice scores and settings last until you refresh.':'Fictional records for testing.')+'</span></aside>':'';
 const previewBanner=preview&&!demoReturn?'<aside class="panel preview-banner" aria-label="Preview mode"><strong>Guest preview</strong><span>Explore lessons and play the Arcade. Scores and settings last until you refresh.</span></aside>':'';
 main.innerHTML=(document.body.hasAttribute('data-identity')?'':demoBanner+previewBanner)+(Object.hasOwn(views,route)&&views[route]||views.home)();
 mountCanvas();
 
 refreshVoiceList();
 if(route==='friends'&&!state.guest&&state.role==='student'&&friendsData===null){friendsData=undefined;api('friends').then(d=>{friendsData=d;}).catch(e=>{friendsData=false;notify(e.message);}).finally(()=>{if(route==='friends')render();});}
 if(route==='arcade'&&gameRun&&!gameRun.done)disposeArcade=mountArcade(main,{gameRun,profile:state.profile,api,speak,notify,onFinish(result){state=result.state;render();}});
 else if(route==='gardens')disposeArcade=mountGardens(main,{profile:state.profile,speak});
 else if(route==='admin'&&$('#admin-root'))disposeArcade=mountAdmin($('#admin-root'),{api,escape,notify,getState:()=>state,demo:Boolean(preview)});
 else if(route==='studio'&&$('#studio-root'))disposeArcade=mountStudio($('#studio-root'),{api,escape,notify,speak,stopAudio,getState:()=>state,demo:Boolean(preview)});
 else if(route==='placement'&&$('#placement-root'))disposeArcade=mountPlacement($('#placement-root'),{api,speak,stopAudio,escape,getState:()=>state,onState:next=>{state=next;chrome();},go:r=>{location.hash=r;}});
 else if(route==='rewards'&&$('#rewards-root'))mountRewardsPage($('#rewards-root'),render);
 else if(route==='login'&&$('#google-signin'))void mountGoogleSignIn($('#google-signin'),{api,onSignedIn:next=>{state=next;void refreshRecordings();resetSmartArabic();parentChildren=[];parentChild='';location.hash=dashboards[state.role]||'home';routeChange();},onError:message=>{const e=$('#identity-error');if(e){e.textContent=message;e.hidden=false;}else notify(message);}});
 else if((route==='teach'||(route==='home'&&state.role==='student'))&&$('#teach-root'))disposeArcade=mountTeach($('#teach-root'),{api,speak,stopAudio,escape,notify,getState:()=>state,onState:next=>{state=next;chrome();engage.celebrate(state);}});
 else if(route==='call'&&$('#call-root'))disposeArcade=mountCall($('#call-root'),{api,speak,stopAudio,escape,notify,onState:next=>{state=next;chrome();engage.celebrate(state);}});
 else if(route==='adventure'&&$('#quest-root'))disposeArcade=mountQuestGame($('#quest-root'),{lessons,speak,stopAudio,escape,api,profile:state.profile,getXp:()=>state.xp,getTier:()=>tierFor(state.profile),onState:next=>{state=next;engage.celebrate(state);}});
 else if(route==='lesson'&&$('#lesson-player')){
  const lesson=lessons.find(x=>x.id===args[0]);
  disposeArcade=mountLessonPlayer($('#lesson-player'),{
   lesson,pool:lessons.flatMap(x=>x.items),api,speak,stopAudio,escape,icon,profile:state.profile,xp:state.xp,
   difficulty:tierFor(state.profile).difficulty,tier:tierFor(state.profile),
   feedback:correct=>{prepareSound();playFeedback(correct);},
   onExit:()=>{location.hash='world/'+lesson.world;},
   onFinish:reply=>{if(reply.state){state=reply.state;engage.celebrate(state);}},
   restart:()=>render()
  });
 }
 if(route==='progress')api('classroom-rankings').then(list=>{
  const target=$('#class-rankings');
  if(!target)return;
  target.innerHTML=list.length?list.map(row=>'<p>'+escape(row.name)+' · Learner '+escape(row.alias)+' · '+row.xp+' XP</p>').join(''):'<p>No shared classroom rankings are available.</p>';
 }).catch(e=>{if($('#class-rankings'))$('#class-rankings').textContent=e.message;});
 if((route==='teacher'||route==='home')&&state.role==='teacher')loadClasses().catch(e=>notify(e.message));
 if(route==='admin'&&!preview)api('admin/school').then(renderSchoolAdmin).catch(e=>notify(e.message));
 if(route==='admin'&&!preview)api('admin').then(list=>{if($('#accounts'))$('#accounts').innerHTML='<h3 style="margin-top:14px">Registered accounts</h3>'+list.map(x=>'<p>'+escape(x.email)+' · '+escape(x.role)+'</p>').join('');}).catch(e=>notify(e.message));
}
const speech=createSpeechService(window,{onUnavailable:notify,remote:async (text,lang)=>{const res=await fetch('/api/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,lang:lang==='en'?'en':'ar'})});if(!res.ok)throw Error('Arabic audio unavailable');return res.arrayBuffer();},onState(status,text){
 $('.layla')?.classList.toggle('talking',status==='playing');
 document.querySelectorAll('.char').forEach(node=>node.classList.toggle('talking',status==='playing'));
 const statusNode=$('#audio-status');
 if(statusNode)statusNode.textContent=({loading:'Preparing audio…',playing:'Audio playing',paused:'Audio paused'})[status]||'';
 const encoded=text?encodeURIComponent(text):'';
 document.querySelectorAll('[data-action^="speak:"],[data-action^="speakslo:"],[data-audio-text]').forEach(button=>{
  const matching=button.dataset.audioText===text||Boolean(encoded&&button.dataset.action?.endsWith(':'+encoded));
  button.classList.toggle('audio-playing',status==='playing'&&matching);
 });
}});
function stopAudio(){speech.stop();}
function speak(value,language='ar',quiet=false,slower=false,onDone,pitch,voiceProfile){
 const profile=state.profile;
 return speech.play(value,{language,quiet,onDone,pitch,voice:voiceProfile,preferred:language==='ar'?profile.arabicVoice:'',rate:slower?Math.min(.65,profile.speed):profile.speed,recordingUrl:language==='ar'?recordings.get(value):undefined});
}
async function refreshRecordings(){
 const account=state;
 recordings.clear();
 if(preview||account.guest||!['teacher','student'].includes(account.role))return;
 try{
  const entries=await api('pronunciations');
  if(state===account)recordings=new Map(entries.map(item=>[item.phrase,'/api/pronunciations/'+encodeURIComponent(item.id)]));
 }catch{}
}
window.speechSynthesis?.addEventListener('voiceschanged',refreshVoiceList);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAudio();});
function mic(){
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Speech){notify('Microphone transcription is unavailable in this browser. You can type your reply.');return;}
 if(recognition){recognition.stop();return;}
 if(!window.confirm('Allow microphone transcription for this reply? Your browser may send audio to its speech service.'))return;
 stopAudio();
 recognition=new Speech();recognition.lang='ar-AE';
 recognition.onresult=e=>{if($('#tutor-input'))$('#tutor-input').value=e.results[0][0].transcript;};
 recognition.onerror=e=>notify(e.error==='not-allowed'?'Microphone permission was declined. You can type your reply.':'Transcription could not start. You can type your reply.');
 recognition.onend=()=>{recognition=null;document.getElementById('tutor-status')?.replaceChildren('Ready to practise');$('.layla')?.classList.remove('talking');};
 try{recognition.start();$('.layla')?.classList.add('talking');document.getElementById('tutor-status')?.replaceChildren('Listening for Arabic…');}catch{recognition=null;notify('The microphone could not start.');}
}
function putText(input,value){
 if(!input)return;
 input.setRangeText(value,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');
 input.focus();
}
function prepareSound(){
 if(!state?.profile.sound||!window.AudioContext)return;
 earcons ||= new AudioContext();
 if(earcons.state==='suspended')earcons.resume().catch(()=>{});
}
function playFeedback(correct){
 if(!earcons||!state.profile.sound||earcons.state!=='running')return;
 const oscillator=earcons.createOscillator(),gain=earcons.createGain(),now=earcons.currentTime;
 oscillator.frequency.setValueAtTime(correct?520:275,now);
 oscillator.frequency.linearRampToValueAtTime(correct?660:240,now+.12);
 gain.gain.setValueAtTime(.05,now);
 gain.gain.exponentialRampToValueAtTime(.001,now+.15);
 oscillator.connect(gain).connect(earcons.destination);
 oscillator.start(now);oscillator.stop(now+.15);
}
async function answer(value){
 prepareSound();
 const r=round;
 const reply=await api('answer',{id:r.id,position:r.position,answer:value});
 r.correct=reply.correct;
 r.combo=reply.correct?r.combo+1:0;
 r.bestCombo=Math.max(r.bestCombo,r.combo);
 playFeedback(reply.correct);
 if(reply.finished){r.score=reply.score;r.position=r.total;r.earned=reply.earned;r.recommendation=reply.recommendation;state=reply.state;}
 else if(reply.next){Object.assign(r,{next:reply.next,position:reply.position,order:[],pairs:[],selected:[],feedback:!reply.correct?'Answer recorded.':r.combo>=3?'Combo ×'+r.combo+'! Keep it going.':'Correct! Keep going.'});}
 else {
  const [ar,en,say]=String(reply.explanation||'').split(' · ');
  r.feedback=en?'Not quite. '+ar+(say?' ('+say+')':'')+' means “'+en+'”. Take your time and try again.':'That choice didn’t work. Take your time and try again.';
 }
 if(round===r&&route==='activity'){render();main.focus({preventScroll:true});}
}
let viewQueue=Promise.resolve();
function saveVideoSlide(lesson,slide){
 if(preview)return;
 const session=state;
 viewQueue=viewQueue.then(async()=>{
  if(state!==session)return;
  const result=await api('video-progress',{lesson,slide});
  if(state===session)state.viewing=[...(state.viewing||[]).filter(item=>item.lesson!==lesson),result];
 }).catch(()=>{});
}
function slide(next=0){
 if(!video||route!=='videos'||!args[0])return;
 const lesson=lessons.find(x=>x.id===video.id);
 video.index=Math.min(lesson.items.length-1,Math.max(0,video.index+next));
 video.visited.add(video.index);
 saveVideoSlide(video.id,video.index);
 render();
 if(video.running){
  speak(lesson.items[video.index].ar);
  clearTimeout(tracking);
  tracking=setTimeout(()=>{
   if(video.index===lesson.items.length-1){video.running=false;video.ended=true;render();}
   else slide(1);
  },6000/(video.speed??state.profile.videoSpeed??1));
 }
}
const PAGES=new Set('home friends learn adventure call teach studio gardens world lesson arcade about report login recover activity tutor writing placement rewards classroom videos revision progress materials settings parent teacher admin more'.split(' '));
function routeChange(){
 if(video)video.running=false;
 clearTimeout(tracking);stopAudio();recognition?.abort();
 main.classList.remove('tb-in');void main.offsetWidth;main.classList.add('tb-in');
applyStyle(gradeNumber(state?.profile?.grade));
 [route,...args]=(location.hash.slice(1)||(state.guest?'login/student':dashboards[state.role]||'home')).split('/');
  // the Play Zone lists are closed, but a single video or arcade mission still opens, for classroom assignments
  if(['game','games','arcade-games'].includes(route)||['videos','arcade'].includes(route)&&(!args[0]||args[0]==='games')){route='home';args=[];history.replaceState(null,'','#home');}
  // an unknown address, or another role's page, goes to your own start page instead of an empty screen
  const reserved={teacher:'teacher',admin:'admin',studio:'admin',parent:'parent'};
  if(!PAGES.has(route)||Object.hasOwn(reserved,route)&&state.role!==reserved[route]){route=dashboards[state.role]||'home';args=[];history.replaceState(null,'','#'+route);}
 if(route!=='arcade'||gameRun?.routeKey!==args.join('/'))gameRun=null;
 const request=++accountRequest;
 if(state.role==='parent'&&['parent','home'].includes(route))api('parent/children').then(children=>{if(request===accountRequest&&state.role==='parent'&&['parent','home'].includes(route)){parentChildren=children;render();}}).catch(e=>notify(e.message));
 if(['settings','classroom'].includes(route)&&state.role==='student'&&!state.guest)api('assignments').then(list=>{if(request===accountRequest){assignments=list;if(!document.activeElement?.closest('form'))render();}}).catch(e=>notify(e.message));
 render();
 if(route==='videos'&&args[0]==='games'){
  const heading=document.getElementById('arcade-heading');
  heading?.focus({preventScroll:true});
  heading?.scrollIntoView({block:'start'});
 }else{
  if(route==='videos')window.scrollTo(0,0);
  main.focus({preventScroll:true});
 }
}
async function action(name,raw){
 switch(name){
  case 'showpassword':{const input=document.getElementById('school-password');if(input){input.type=input.type==='password'?'text':'password';document.querySelector('[data-action=showpassword]').textContent=input.type==='password'?'Show password':'Hide password';}return;}
  case 'account':account();return;
  case 'streak':dialog.innerHTML=engage.streakDialog(state);if(!dialog.open)dialog.showModal();return;
  case 'goal':state=await api('settings',{dailyGoal:Number(raw)});render();notify('Daily goal set to '+raw+' XP.');return;
  case 'freeze':state=await api('streak/freeze',{});dialog.innerHTML=engage.streakDialog(state);render();notify('Streak freeze added. It will protect one missed day.');return;
  case 'request':friendsData=await api('friends/request',{friend:raw});await refreshFriendSearch();render();notify('Friend request sent!');return;
  case 'accept':friendsData=await api('friends/accept',{friend:raw});state.friendRequests=friendsData.requests.length;await refreshFriendSearch();render();notify('You are now friends!');return;
  case 'decline':friendsData=await api('friends/decline',{friend:raw});state.friendRequests=friendsData.requests.length;render();notify('Request declined.');return;
  case 'cancel':friendsData=await api('friends/cancel',{friend:raw});await refreshFriendSearch();render();notify('Request cancelled.');return;
  case 'discover':state=await api('settings',{discoverable:raw==='on'});friendsData=await api('friends');render();notify(raw==='on'?'Other students can find you by name.':'You are hidden from search.');return;
  case 'addfriend':{const input=$('#friend-input');friendsData=await api('friends/add',{code:input?.value||''});render();notify('Friend added!');return;}
  case 'nudge':friendsData=await api('friends/nudge',{friend:raw});render();notify('Nudge sent!');return;
  case 'unfriend':friendsData=await api('friends/remove',{friend:raw});render();notify('Friend removed.');return;
  case 'copycode':{const code=$('#friend-code')?.textContent||'';try{await navigator.clipboard.writeText(code);notify('Friend code copied.');}catch{notify('Your code is '+code);}return;}
  case 'arcadereset':gameRun=null;render();return;
  case 'print':window.print();return;
  case 'onboarding':onboarding();return;
  case 'placementlevel':state=await api('settings',{level:round.recommendation});location.hash='settings';return;
  case 'profile':location.hash='settings';return;
  case 'closedialog':dialog.close();return;
  case 'logout':
   recordings.clear();
   if(demoReturn){
    ({state,preview,lessons}=demoReturn);
    demoReturn=null;
    try{sessionStorage.removeItem('lugha-demo-role');}catch{/* private mode */}
   }else{
    await api('logout',{});
    state=await api('guest',{});
   }
   resetSmartArabic();account();return;
  case 'meaning':study.meaning=!study.meaning;break;
  case 'example':study.example=!study.example;break;
  case 'study':study.cursor+=Number(raw);study.meaning=study.example=false;stopAudio();break;
  case 'start':{const [kind,target]=raw.split(':');await start(kind,target);return;}
  case 'replay':await start(round.kind,round.target,round.difficulty,round.visual);return;
  case 'speak':void speak(decodeURIComponent(raw));return;
  case 'speakslo':void speak(decodeURIComponent(raw),'ar',false,true);return;
  case 'pause':speech.toggle();return;
  case 'answer':await answer(round.next.options[Number(raw)]);return;
  case 'visualgame':await start('game',4,round.difficulty,true);return;
  case 'order':if(!round.order.includes(Number(raw)))round.order.push(Number(raw));break;
  case 'undoorder':round.order.pop();break;
  case 'checkorder':await answer(round.order.map(i=>round.next.options[i]).join(round.next.join));return;
  case 'memory':
   round.selected.push(Number(raw));
   if(round.selected.length===2){round.pairs.push(round.selected);round.selected=[];}
   break;
  case 'resetmemory':round.pairs=[];round.selected=[];break;
  case 'checkmemory':await answer(JSON.stringify(round.pairs.map(pair=>pair.map(i=>round.next.options[i]).sort().join('|')).sort()));return;
  case 'undo-stroke':strokes.pop();$('#canvas')?.paint();return;
  case 'clear-stroke':strokes=[];$('#canvas')?.paint();return;
  case 'check-trace':{
   const out=checkTrace(),box=$('#trace-result');
   if(box){box.className='trace-result '+(out.ok?'good':'bad');box.textContent=out.msg;}
   return;
  }
  case 'trace-answer':
   if(!strokes.length&&!$('#typed-ar')?.value.trim())throw Error('Trace the model or enter your writing first.');
   await answer('I reviewed my work');return;
  case 'key':putText($('#typed-ar'),decodeURIComponent(raw));return;
  case 'writingprev':writing.index=Math.max(0,writing.index-1);writing.reveal=false;break;
  case 'writingnext':writing.index=Math.min(lessons.flatMap(x=>x.items).length-1,writing.index+1);writing.reveal=false;break;
  case 'writingmode':writing.dictation=raw==='dictation';writing.reveal=false;break;
  case 'reveal-writing':writing.reveal=true;{const guide=$('.trace-guide');guide.textContent=lessons.flatMap(x=>x.items)[writing.index].ar;}return;
  case 'save-writing':{
   if(!strokes.length&&!$('#typed-ar')?.value.trim())throw Error('Write something before saving your self-assessment.');
   const attempt=await api('attempt',{kind:'writing',target:raw});
   const result=await api('answer',{id:attempt.id,position:0,answer:'I reviewed my work'});
   state=result.state;notify('Writing practice saved.');break;
  }
  case 'video-play':video.running=!video.running;if(!video.running){clearTimeout(tracking);stopAudio();break;}if(video.ended){video.index=0;video.visited=new Set([0]);video.ended=false;}slide();return;
  case 'pztab':pzTab=['all','arcade','brain','stories'].includes(raw)?raw:'all';if(args[0]==='games')location.hash='videos';else render();return;
  case 'pzsurprise':{const ids=Object.keys(cabinets);location.hash='arcade/'+ids[Math.floor(Math.random()*ids.length)];return;}
  case 'video-speed':video.speed=Number(raw);if(video.running)slide();else render();return;
  case 'storyjump':slide(Number(raw)-video.index);return;
  case 'video-prev':slide(-1);return;
  case 'video-next':slide(1);return;
  case 'shop':state=await api('shop',{item:Number(raw)});notify('Cosmetic equipped.');break;
  case 'tutortopic':selectTutorTopic(Number(raw));return;
  case 'tutorprompt':{const prompt=conversationTopics[tutor.topic]?.prompts[Number(raw)]?.[0];if(prompt)await sendTutor(prompt);return;}
  case 'guided':selectTutorTopic(tutor.topic);return;
  case 'tutorai':if(state.ai&&!state.guest&&state.role==='student')selectTutorTopic(tutor.topic,true);return;
  case 'endtutor':stopAudio();recognition?.abort();tutor={topic:null,history:[],ai:false};break;
  case 'tutorreplay':{const last=tutor.history.findLast(entry=>entry.sample);if(last)speak(last.sample);return;}
  case 'tutorstop':stopAudio();return;
  case 'mic':mic();return;
  case 'room':await showRoom(raw);return;
  case 'student':{const [room,uid]=raw.split(':');await showStudent(room,uid);return;}
  case 'visibility':{const [room,enabled]=raw.split(':');await api('classroom/visibility',{room,visible:enabled==='yes'});await showRoom(room);notify('Leaderboard visibility updated.');return;}
  case 'export':{
   const report=await api('classroom/report',{room:raw});
   const href=URL.createObjectURL(new Blob(['Learner alias,XP,Lessons\n'+report.map(x=>[x.alias,x.xp,x.lessons].join(',')).join('\n')],{type:'text/csv'}));
   const a=document.createElement('a');a.href=href;a.download='lugha-classroom.csv';a.click();setTimeout(()=>URL.revokeObjectURL(href),1000);return;
  }
  default:return;
 }
 render();
}
async function refreshFriendSearch(){
 if(friendQuery.trim().length<2){friendResults=undefined;return;}
 try{friendResults=await api('friends/search',{q:friendQuery});}catch(e){friendResults=[];notify(e.message);}
}
document.addEventListener('input',event=>{
 if(event.target?.id!=='friend-search')return;
 friendQuery=event.target.value;
 clearTimeout(friendTimer);
 const paint=()=>{const box=$('#search-results');if(box)box.innerHTML=engage.searchResults(friendResults,friendQuery);};
 friendResults=friendQuery.trim().length<2?undefined:null;paint();
 friendTimer=setTimeout(async()=>{const asked=friendQuery;await refreshFriendSearch();if(asked===friendQuery&&route==='friends')paint();},280);
});
document.addEventListener('keydown',event=>{if(event.key==='Enter'&&event.target?.id==='friend-input'){event.preventDefault();document.querySelector('[data-action=addfriend]')?.click();}});
document.addEventListener('keydown',event=>{
 if(route!=='videos'||!args[0]||!video||event.target?.closest?.('input,select,textarea,button,summary'))return;
 if(event.key==='ArrowRight'){event.preventDefault();slide(1);}
 else if(event.key==='ArrowLeft'){event.preventDefault();slide(-1);}
 else if(event.key===' '){event.preventDefault();document.querySelector('[data-action="video-play"]')?.click();}
});
document.addEventListener('click',async event=>{
 const control=event.target.closest('[data-action]');
 if(!control||busy)return;
 const [name,...parts]=control.dataset.action.split(':');
 busy=true;
 try{await action(name,parts.join(':'));}catch(e){notify(e.message);}finally{busy=false;}
});
document.addEventListener('submit',async event=>{
 event.preventDefault();
 if(busy)return;
 busy=true;
 const form=event.target, data=Object.fromEntries(new FormData(form,event.submitter));
 if(form.id==='account-form')form.classList.add('is-busy');
 try{
  if(form.classList.contains('pronunciation-upload')){
   const file=data.recording;
   if(!file?.size||file.size>1500000)throw Error('Choose an MP3 or WAV recording up to 1.5 MB.');
   const audio=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(String(reader.result).split(',')[1]);
    reader.onerror=()=>reject(Error('Could not read the recording.'));
    reader.readAsDataURL(file);
   });
   await api('pronunciations',{course:data.course,item:data.item,audio});
   form.reset();
   await refreshRecordings();
   notify('Pronunciation recording uploaded.');
   return;
  }
  if(form.classList.contains('school-admin-form')){
   data.support=Object.fromEntries(Object.keys(data).filter(key=>key.startsWith('support-')).map(key=>[key.slice(8),true]));
   await api('admin/school',data);
   renderSchoolAdmin(await api('admin/school'));
   notify('School record updated.');
   return;
  }
  switch(form.id){
   case 'preferences':{
    const first=dialog.contains(form);
    for(const key of ['minutes','english','arabic','spacing','speed','videoSpeed'])if(key in data)data[key]=Number(data[key]);
    for(const check of form.querySelectorAll('input[type=checkbox]'))data[check.name]=check.checked;
    state=await api('settings',{...data,onboarded:true});
    if(first)dialog.close();
    render();notify('Preferences saved.');break;
   }
   case 'account-form':{
    const message=document.getElementById('identity-error');
    message.hidden=true;
    try{
     const username=data.username?.trim();
     const credentials=Object.hasOwn(demoCredentials,data.role)?demoCredentials[data.role]:null;
     if(data.mode==='login'&&credentials&&username?.toLowerCase()===credentials[0]){
      if(data.password!==credentials[1])throw Error('The demo username or password is incorrect.');
      demoReturn??={state,preview,lessons};
      try{sessionStorage.setItem('lugha-demo-role',data.role);}catch{/* private mode */}
      preview=demoPortals[data.role];
      state=preview.state;
      lessons=preview.lessons;
      assignments=[];parentChildren=[];parentChild='';
      resetSmartArabic();
      recordings.clear();
      location.hash=dashboards[state.role]||'home';
      routeChange();
      break;
     }
     if(preview)throw Error('School accounts are temporarily unavailable. Try the demo for your role or continue as a guest.');
     if(data.mode==='forgot'){
      await api('recover',{email:username});
      notify('If the account is eligible, a reset link will be sent.');
     }else if(data.mode==='reset'){
      await api('reset',{token:args[0],password:data.password});
      location.hash='login/'+signInRole;
      notify('Password updated. Sign in with the new password.');
     }else{
      state=await api('login',{email:username,password:data.password,role:data.role,remember:data.remember==='on'});
      void refreshRecordings();
      resetSmartArabic();
      parentChildren=[];parentChild='';
      location.hash=dashboards[state.role]||'home';
      routeChange();
     }
    }catch(e){if(message.isConnected){message.textContent=e.message;message.hidden=false;}}
    break;
   }   case 'arcade-start':{
    const name=args[0],world=data.world===''?null:Number(data.world);
    const routeKey=args.join('/');
    const result=await api('arcade/start',{game:name,difficulty:data.difficulty,world,assist:data.assist==='on',...(args[1]==='classroom'?{assignment:args[2]}:args[2]?{lesson:args[2]}:{})});
    result.lesson=args[1]==='classroom'?null:args[2]||null;
    if(route==='arcade'&&args.join('/')===routeKey){result.routeKey=routeKey;gameRun=result;render();}
    break;
   }
   case 'game-form':await start('game',args[0],data.difficulty,data.format==='Text');break;
   case 'filters':filters=data;render();break;
   case 'join-form':await api('join',data);assignments=await api('assignments');render();notify('Classroom joined.');break;
   case 'class-create':{const result=await api('classroom/create',data);form.reset();await loadClasses();await showRoom(result.code);notify('Classroom created.');break;}
   case 'arcade-assign-form':await api('classroom/arcade',data);await showRoom(data.room);notify('Arcade challenge assigned.');break;
   case 'assign-form':await api('classroom/assign',data);await showRoom(data.room);notify('Activity assigned.');break;
   case 'content-form':{
    const id=data.existing||'l'+crypto.randomUUID().replace(/-/g,'').slice(0,18);
    const items=data.items.split('\n').filter(line=>line.trim()).map(line=>{const [ar,en,say]=line.split('|').map(x=>x.trim());return {ar,en,say};});
    lessons=await api('admin/lesson',{lesson:{id,title:data.title,world:Number(data.world),items}});render();notify('Lesson saved.');break;
   }
   case 'grade-form':await api('admin/grade',{email:data.email,grade:data.grade});form.reset();notify('Grade saved.');break;
   case 'chat-form':await sendTutor(data.message,event.submitter);break;
  }
 }catch(e){notify(e.message);}finally{form.classList.remove('is-busy');busy=false;}
});
document.addEventListener('change',event=>{
 const {id,value}=event.target;
 if(id==='video-pace'&&video){video.speed=Number(value);if(video.running)slide();}
 if(id==='parent-child'){parentChild=value;render();document.getElementById("parent-child")?.focus();}
 if(id==='existing'){
  const lesson=lessons.find(x=>x.id===value),form=event.target.form;
  form.elements.title.value=lesson?.title||'';
  form.elements.world.value=lesson?.world||0;
  form.elements.items.value=lesson?.items.map(x=>[x.ar,x.en,x.say].join(' | ')).join('\n')||'';
 }
});
/* Screens glide instead of jumping; browsers without view transitions, and the "Reduce motion" setting, simply switch. */
const calm=()=>Boolean(state?.profile?.motion)||matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSignIn=name=>name==='login'||name==='recover';
let enterTimer;
/* Cards rise in one after another for a moment after arriving, then the class goes so later redraws stay still. */
function enter(){
 clearTimeout(enterTimer);main.classList.remove('tb-in','page-enter');
 if(calm())return;
 void main.offsetWidth;main.classList.add('page-enter');
 enterTimer=setTimeout(()=>main.classList.remove('page-enter'),1100);
}
function onHashChange(){
 const next=location.hash.slice(1).split('/'),within=document.body.hasAttribute('data-identity')&&isSignIn(next[0]);
 document.body.toggleAttribute('data-identity-switching',within);
 const show=()=>{routeChange();if(!within)enter();else main.classList.remove('tb-in');};
 if(calm()||!document.startViewTransition){show();return;}
 const order=['student','teacher','admin','forgot'],at=name=>Math.max(0,order.indexOf(name));
 if(within)document.documentElement.dataset.glide=at(next[1])<at(args[0])?'back':'forward';
 const run=document.startViewTransition(show);
 run.ready.catch(()=>{});
 run.finished.finally(()=>{delete document.documentElement.dataset.glide;});
}
window.addEventListener('hashchange',onHashChange);
startMotion(calm);
/* Click ripple. Drawn in its own layer over the control, so no button's layout changes. */
document.addEventListener('pointerdown',event=>{
 const control=event.target.closest?.('button,.btn,.nav-link,.identity-role');
 if(!control||control.disabled||event.button!==0||calm())return;
 const box=control.getBoundingClientRect(),clip=document.createElement('span'),dot=document.createElement('span');
 clip.className='ripple-clip';clip.setAttribute('aria-hidden','true');
 Object.assign(clip.style,{left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px',borderRadius:getComputedStyle(control).borderRadius,color:getComputedStyle(control).color});
 const size=2*Math.hypot(box.width,box.height);
 Object.assign(dot.style,{left:event.clientX-box.left+'px',top:event.clientY-box.top+'px',width:size+'px',height:size+'px',margin:-size/2+'px'});
 clip.append(dot);(control.closest('dialog')||document.body).append(clip);setTimeout(()=>clip.remove(),650);
});
async function init(){
 try{
  state=await api('state');
  if(state?.preview){
   preview=createPreview();
   state=preview.state;
   lessons=preview.lessons;
   branding={logo:true};
  }
  if(!preview)[lessons,branding]=await Promise.all([api('content'),api('branding')]);
  if(!preview)canRecover=(await api('config',{}).catch(()=>null))?.recovery===true;
  if(!state)state=await api('guest',{});
 /* A demo portal is only in the browser, so remember it for this tab and a refresh keeps the teacher where they were. */
 let demoRole='';try{demoRole=sessionStorage.getItem('lugha-demo-role')||'';}catch{/* private mode */}
 if(demoRole&&demoPortals[demoRole]&&state.role==='student'){
  demoReturn??={state,preview,lessons};
  preview=demoPortals[demoRole];state=preview.state;lessons=preview.lessons;
 }
  void refreshRecordings();
  claimStorage();
  initRewards({api,notify,getState:()=>state,onState:next=>{state=next;chrome();}});
  resetSmartArabic=mountLayla({escape,speak,stopAudio,canUse:()=>state.role==='student'&&!['login','recover'].includes(route)});
  routeChange();
 }catch(e){main.innerHTML='<section class="panel"><img class="giis-logo" src="/giis-logo.png" alt="Global Indian International School"><h1>'+ (e.status===503?'LUGHA is temporarily unavailable':'LUGHA could not start') +'</h1><p>'+escape(e.message)+'</p><a class="btn" href="/">Retry</a></section>';}
}
init();

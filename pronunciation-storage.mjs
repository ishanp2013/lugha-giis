import {one,query,run} from './database.mjs';

const bucket='lugha-pronunciation';
export const maxAudioBytes=1500000;
export const playbackAvailable=()=>Boolean(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY);
const studentAccess=`EXISTS (SELECT 1 FROM members m JOIN classrooms room ON room.id=m.room
 JOIN assignments a ON a.room=room.id WHERE m.uid=? AND room.teacher=c.teacher
 AND (a.lesson=c.lesson OR a.lesson=('videos/' || c.lesson)))`;

export function recordingType(bytes){
 if(bytes.length<16||bytes.length>maxAudioBytes)return null;
 if(bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WAVE')return 'audio/wav';
 if(bytes.toString('ascii',0,3)==='ID3'||(bytes[0]===255&&(bytes[1]&224)===224&&(bytes[1]&6)!==0))return 'audio/mpeg';
 return null;
}
async function storage(id,{method='GET',mime,bytes}={}){
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 const url=new URL('/storage/v1/object/'+(method==='GET'?'authenticated/':'')+bucket+'/'+encodeURIComponent(id),process.env.SUPABASE_URL);
 if(url.protocol!=='https:')throw Error('Supabase storage requires HTTPS.');
 const headers={apikey:key};
 if(key.startsWith('ey'))headers.Authorization='Bearer '+key;
 if(mime)headers['Content-Type']=mime;
 return fetch(url,{method,headers,body:bytes,cache:'no-store',signal:AbortSignal.timeout(12000)});
}
export async function listPronunciations(user){
 if(!playbackAvailable()||!user.email||!['teacher','student'].includes(user.role))return [];
 return query(`SELECT p.id,p.course,p.item,p.phrase FROM course_pronunciations p
 JOIN teacher_courses c ON c.id=p.course WHERE ${user.role==='teacher'?'c.teacher=?':studentAccess} ORDER BY p.id`,user.id);
}
export async function getPronunciation(user,id,fail){
 if(!playbackAvailable()||!user.email||!['teacher','student'].includes(user.role))fail(404,'Recording unavailable.');
 const recording=await one(`SELECT p.mime FROM course_pronunciations p JOIN teacher_courses c ON c.id=p.course
 WHERE p.id=? AND ${user.role==='teacher'?'c.teacher=?':studentAccess}`,id,user.id);
 if(!recording)fail(404,'Recording unavailable.');
 const response=await storage(id);
 if(!response.ok)fail(502,'The recording could not be loaded.');
 return new Response(response.body,{headers:{'Content-Type':recording.mime,'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
}
export async function uploadPronunciation(user,body,id,fail){
 if(!playbackAvailable())fail(503,'Teacher recording storage is not connected.');
 const course=await one('SELECT lesson FROM teacher_courses WHERE id=? AND teacher=?',String(body.course??''),user.id);
 if(!course?.lesson)fail(404,'Choose one of your courses with a starter lesson.');
 const content=await one('SELECT data FROM content WHERE id=?',course.lesson);
 const item=content&&JSON.parse(content.data).items.find(entry=>entry.id===body.item);
 if(!item)fail(400,'Choose a phrase in the starter lesson.');
 if(typeof body.audio!=='string'||!/^[-A-Za-z0-9+/]+={0,2}$/.test(body.audio)||body.audio.length>Math.ceil(maxAudioBytes/3)*4)fail(400,'Choose an MP3 or WAV recording up to 1.5 MB.');
 const bytes=Buffer.from(body.audio,'base64'),mime=recordingType(bytes);
 if(!mime)fail(400,'Choose a valid MP3 or WAV recording up to 1.5 MB.');
 if(await one('SELECT id FROM course_pronunciations WHERE course=? AND item=?',body.course,item.id))fail(409,'This phrase already has a recording in this course.');
 const response=await storage(id,{method:'POST',mime,bytes});
 if(!response.ok)fail(502,'The recording could not be uploaded.');
 try{
  await run('INSERT INTO course_pronunciations VALUES(?,?,?,?,?)',id,body.course,item.id,item.ar,mime);
 }catch(error){await storage(id,{method:'DELETE'}).catch(()=>{});throw error;}
 return {id,course:body.course,item:item.id,phrase:item.ar};
}

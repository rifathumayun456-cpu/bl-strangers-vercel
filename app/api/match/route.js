import { redis, TTL } from '@/lib/redis';
import { profileFor, json, type Profile } from '@/lib/server';
export const runtime='nodejs';
export async function POST(req:Request){
 try{
  const me=await profileFor(req); if(!me)return json({error:'Session পাওয়া যায়নি। আবার প্রবেশ করুন।'},401);
  const body=await req.json(); const mode=['same','other','any'].includes(body.mode)?body.mode:'any';
  const r=redis(); const queue='bl:queue';
  await r.zrem(queue,me.id);
  const ids=await r.zrange<string>(queue,0,49);
  for(const otherId of ids){
   if(otherId===me.id)continue;
   const other=await r.get<Profile>(`bl:user:${otherId}`); if(!other){await r.zrem(queue,otherId);continue;}
   const existing=await r.get<string>(`bl:roomof:${otherId}`); const locked=await r.get<string>(`bl:lock:${otherId}`); if(existing||locked)continue;
   const blockedByMe=await r.sismember(`bl:blocked:${me.id}`,otherId); const blockedMe=await r.sismember(`bl:blocked:${otherId}`,me.id); if(blockedByMe||blockedMe)continue;
   const same=me.departmentKey===other.departmentKey;
   const modeOK=(m:string)=>m==='any'||(m==='same'&&same)||(m==='other'&&!same);
   const otherMode=await r.get<string>(`bl:mode:${otherId}`)||'any';
   if(!modeOK(mode)||!modeOK(otherMode))continue;
   const roomId=newIdRoom(me.id,otherId);
   const myClaim=await r.set(`bl:lock:${me.id}`,roomId,{nx:true,ex:TTL}); if(!myClaim) return json({status:'waiting'});
   const claimed=await r.set(`bl:lock:${otherId}`,roomId,{nx:true,ex:TTL}); if(!claimed){await r.del(`bl:lock:${me.id}`);continue;}
   const room={id:roomId,a:me.id,b:otherId,createdAt:Date.now(),status:'active'};
   await r.set(`bl:room:${roomId}`,room,{ex:TTL}); await r.set(`bl:roomof:${me.id}`,roomId,{ex:TTL}); await r.set(`bl:roomof:${otherId}`,roomId,{ex:TTL});
   await r.zrem(queue,otherId); await r.zrem(queue,me.id); await r.set(`bl:partner:${me.id}`,otherId,{ex:TTL}); await r.set(`bl:partner:${otherId}`,me.id,{ex:TTL});
   await r.set(`bl:mode:${me.id}`,mode,{ex:TTL});
   return json({status:'matched',roomId,partner:{id:other.id,alias:other.alias,department:other.department,subject:other.subject}});
  }
  await r.set(`bl:mode:${me.id}`,mode,{ex:TTL}); await r.zadd(queue,{score:Date.now(),member:me.id}); await r.expire(queue,TTL);
  return json({status:'waiting'});
 }catch(e){return json({error:'Matching সার্ভারে সমস্যা হয়েছে।'},500)}
}
function newIdRoom(a:string,b:string){return [a,b].sort().join('_')+'_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,8)}

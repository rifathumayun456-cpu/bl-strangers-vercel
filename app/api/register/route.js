import { redis, TTL } from '@/lib/redis';
import { newId, norm, json, type Profile } from '@/lib/server';
export const runtime='nodejs';
export async function POST(req:Request){
 try{
  const body=await req.json(); const department=norm(body.department,60); const subject=norm(body.subject,80);
  if(department.length<2) return json({error:'Department কমপক্ষে ২ অক্ষরের লিখুন।'},400);
  const r=redis(); const id=newId(16), token=newId(32); const alias='Stranger-'+id.slice(0,5).toUpperCase();
  const profile:Profile={id,alias,department,departmentKey:department.toLocaleLowerCase(),subject,createdAt:Date.now()};
  await r.set(`bl:user:${id}`,profile,{ex:TTL}); await r.set(`bl:token:${token}`,id,{ex:TTL});
  return json({token,profile:{id,alias,department,subject}});
 }catch(e){return json({error:'সার্ভার বা Database সংযোগে সমস্যা। Vercel Environment Variables পরীক্ষা করুন।'},500)}
}

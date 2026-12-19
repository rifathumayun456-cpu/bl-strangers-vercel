import { redis,TTL } from '@/lib/redis'; import { profileFor,json } from '@/lib/server';
export const runtime='nodejs';
export async function POST(req:Request){try{const me=await profileFor(req);if(!me)return json({error:'Session expired'},401);const {target}=await req.json();if(typeof target!=='string'||target.length>100)return json({error:'Invalid target'},400);const r=redis();await r.sadd(`bl:blocked:${me.id}`,target);await r.expire(`bl:blocked:${me.id}`,TTL*24);return json({ok:true});}catch{return json({error:'Block করা যায়নি'},500)}}

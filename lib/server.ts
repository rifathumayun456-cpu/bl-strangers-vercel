import { randomBytes } from 'node:crypto';
import { redis, TTL } from './redis';
export type Profile = { id:string; alias:string; department:string; departmentKey:string; subject:string; createdAt:number };
export function newId(n=24){ return randomBytes(n).toString('base64url'); }
export async function profileFor(request: Request): Promise<Profile|null> {
 const h=request.headers.get('authorization')||''; const token=h.startsWith('Bearer ')?h.slice(7):'';
 if(!token || token.length>100) return null;
 const r=redis(); const id=await r.get<string>(`bl:token:${token}`); if(!id) return null;
 return await r.get<Profile>(`bl:user:${id}`);
}
export function json(data:unknown,status=200){return Response.json(data,{status,headers:{'Cache-Control':'no-store'}})}
export function norm(v:unknown,max:number){return typeof v==='string'?v.trim().replace(/\s+/g,' ').slice(0,max):''}

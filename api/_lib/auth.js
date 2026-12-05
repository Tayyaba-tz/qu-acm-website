import crypto from 'node:crypto';import {db} from './db.js';
const secret=()=>{const s=process.env.SESSION_SECRET;if(!s||s.length<32)throw new Error('SESSION_SECRET must be set (32 or more characters)');return s};
const sign=p=>crypto.createHmac('sha256',secret()).update(p).digest('base64url');
const fp=h=>crypto.createHash('sha256').update(h).digest('hex').slice(0,12);
export const hashPassword=pw=>{const salt=crypto.randomBytes(16);return `scrypt$${salt.toString('hex')}$${crypto.scryptSync(pw,salt,64).toString('hex')}`};
const check=(pw,stored)=>{const [t,s,h]=String(stored).split('$');if(t!=='scrypt'||!s||!h)return false;const a=crypto.scryptSync(pw,Buffer.from(s,'hex'),64),b=Buffer.from(h,'hex');return a.length===b.length&&crypto.timingSafeEqual(a,b)};
const DUMMY=hashPassword('not-a-real-password');
export const verifyLogin=(pw,stored)=>{const ok=check(pw,stored||DUMMY);return !!stored&&ok};
export const makeCookie=(req,a)=>{const p=Buffer.from(JSON.stringify({id:a.id,ph:fp(a.password_hash),exp:Date.now()+8*3600e3})).toString('base64url');
 return `acm_session=${p}.${sign(p)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800${req.headers['x-forwarded-proto']==='https'?'; Secure':''}`};
export const clearCookie='acm_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0';
export async function currentAdmin(req){
 const c=/(?:^|;\s*)acm_session=([^;]+)/.exec(req.headers.cookie||'');if(!c)return null;
 const [p,sg]=c[1].split('.');if(!p||!sg)return null;const e=sign(p);
 if(e.length!==sg.length||!crypto.timingSafeEqual(Buffer.from(e),Buffer.from(sg)))return null;
 let d;try{d=JSON.parse(Buffer.from(p,'base64url').toString())}catch{return null}
 if(!d||!(d.exp>Date.now()))return null;
 const {rows:[a]}=await db().query('select id,name,email,role,active,password_hash from admins where id=$1',[d.id]);
 if(!a||!a.active||fp(a.password_hash)!==d.ph)return null;delete a.password_hash;return a}
// Roles: Super Admin can do everything. Editor manages events and can read data. Change here to adjust.
const EDITOR=['events:read','events:write','registrations:read','members:read','messages:read','messages:write','stats:read'];
export const can=(role,a)=>role==='super_admin'||(role==='editor'&&EDITOR.includes(a));

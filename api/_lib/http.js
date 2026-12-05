import crypto from 'node:crypto';import {db} from './db.js';
export const json=(res,code,b)=>{res.statusCode=code;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(b))};
// A cross-site page cannot set x-forwarded-host (it would need a CORS preflight), so using it here is safe.
const sameOrigin=r=>{const o=r.headers.origin;if(!o)return true;try{return new URL(o).host===(r.headers['x-forwarded-host']||r.headers.host)}catch{return false}};
async function readBody(r){
 if(r.body&&typeof r.body==='object')return r.body;
 let t='';for await(const c of r){t+=c;if(t.length>20000)throw Object.assign(new Error('big'),{code:'BIG'})}
 return JSON.parse(t||'{}')}
export const route=(h,opts={})=>async(req,res)=>{try{
 const f=h[req.method];if(!f){res.setHeader('Allow',Object.keys(h).join(', '));return json(res,405,{error:'Method not allowed'})}
 if(req.method!=='GET'&&req.method!=='HEAD'){
  if(!sameOrigin(req)||(opts.strict&&!req.headers.origin))return json(res,403,{error:'Request blocked.'});
  if(req.method!=='DELETE'){
   if(!String(req.headers['content-type']||'').includes('application/json'))return json(res,415,{error:'Send JSON.'});
   try{req.json=await readBody(req)}catch{return json(res,400,{error:'The request could not be read.'})}
   if(!req.json||typeof req.json!=='object'||Array.isArray(req.json))return json(res,400,{error:'The request could not be read.'})}}
 await f(req,res)}catch(e){if(String(e.code||'').startsWith('22'))return json(res,400,{error:'Some values are not valid.'});console.error(e);json(res,500,{error:'Something went wrong. Please try again later.'})}};
// Rate limit by hashed IP, so raw addresses are never stored.
export async function allowed(req,name,max,minutes){
 const ip=String(req.headers['x-forwarded-for']||req.socket?.remoteAddress||'').split(',')[0].trim();
 const key=name+':'+crypto.createHash('sha256').update(ip+(process.env.RATE_SALT||'salt')).digest('hex').slice(0,24);
 const q=db();await q.query(`delete from rate_limits where at<now()-interval '1 day'`);
 const {rows:[{n}]}=await q.query(`select count(*)::int n from rate_limits where key=$1 and at>now()-($2||' minutes')::interval`,[key,String(minutes)]);
 if(n>=max)return false;await q.query('insert into rate_limits(key) values($1)',[key]);return true}
export const pick=(b,keys)=>Object.fromEntries(keys.map(k=>[k,k==='agree'||k==='paid_claimed'?b[k]===true:typeof b[k]==='string'?b[k].trim():'']));
export const tooMany=res=>json(res,429,{error:'Too many attempts. Please wait a few minutes and try again.'});
export const isDup=e=>e&&e.code==='23505';

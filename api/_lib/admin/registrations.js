import {db} from '../db.js';import {json} from '../http.js';import {can} from '../auth.js';
const int=v=>{const n=Number(v);return Number.isInteger(n)&&n>0?n:0};
const csv=v=>{let t=v instanceof Date?v.toISOString():String(v??'');if(/^[=+\-@\t\r]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
export const GET=async(req,res)=>{
 const ev=int(req.query?.event_id);
 const {rows}=await db().query(`select r.id,r.event_id,e.title event_title,e.fee_pkr,r.name,r.email,r.phone,r.university,r.paid_claimed,r.payment_ref,r.payment_status,r.created_at from event_registrations r join events e on e.id=r.event_id where ($1=0 or r.event_id=$1) order by r.created_at desc`,[ev]);
 if(req.query?.format==='csv'){
  if(!can(req.admin.role,'registrations:export'))return json(res,403,{error:'You do not have permission to do this.'});
  const cols=['event_title','name','email','phone','university','fee_pkr','paid_claimed','payment_ref','payment_status','created_at'];
  res.statusCode=200;res.setHeader('Content-Type','text/csv; charset=utf-8');res.setHeader('Content-Disposition','attachment; filename="registrations.csv"');res.setHeader('Cache-Control','no-store');
  return res.end([cols.join(','),...rows.map(r=>cols.map(c=>csv(r[c])).join(','))].join('\n'))}
 json(res,200,{registrations:rows})};
export const PATCH=async(req,res)=>{const s=req.json.payment_status;
 if(!['claimed','verified','rejected'].includes(s))return json(res,400,{error:'Choose claimed, verified or rejected.'});
 const r=await db().query(`update event_registrations set payment_status=$1 where id=$2 and payment_status<>'not_required'`,[s,int(req.query?.id)]);
 json(res,r.rowCount?200:404,r.rowCount?{ok:true}:{error:'Registration not found, or no payment is needed.'})};
export const DELETE=async(req,res)=>{const r=await db().query('delete from event_registrations where id=$1',[int(req.query?.id)]);json(res,r.rowCount?200:404,r.rowCount?{ok:true}:{error:'Not found.'})};

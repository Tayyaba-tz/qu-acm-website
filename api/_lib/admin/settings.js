import {db} from '../db.js';import {json} from '../http.js';import {email} from '../../../shared/rules.js';
export const KEYS=['contact_email','contact_phone','contact_address','contact_office','payment_note','about_1','about_2'];
export const GET=async(req,res)=>json(res,200,{settings:Object.fromEntries((await db().query('select key,value from settings')).rows.map(r=>[r.key,r.value]))});
export const PATCH=async(req,res)=>{const errors={};const up=[];
 for(const k of KEYS){if(req.json[k]===undefined)continue;const v=req.json[k];
  if(typeof v!=='string'||v.length>1000){errors[k]='Use text up to 1000 characters';continue}
  if(k==='contact_email'&&v.trim()&&email(v))errors[k]=email(v);else up.push([k,v.trim()])}
 if(Object.keys(errors).length)return json(res,400,{errors});
 for(const [k,v] of up)await db().query('insert into settings(key,value) values($1,$2) on conflict(key) do update set value=excluded.value',[k,v]);json(res,200,{ok:true})};

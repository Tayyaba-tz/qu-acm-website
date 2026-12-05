import {db} from '../db.js';import {json} from '../http.js';import {sendMail} from '../mail.js';
const int=v=>{const n=Number(v);return Number.isInteger(n)&&n>0?n:0};
export const GET=async(req,res)=>{const st=['pending','approved','rejected'].includes(req.query?.status)?req.query.status:null;
 json(res,200,{members:(await db().query('select id,name,email,phone,student_id,department,semester,interest,statement,status,created_at from members where ($1::text is null or status=$1) order by created_at desc',[st])).rows})};
export const PATCH=async(req,res)=>{const s=req.json.status;if(!['pending','approved','rejected'].includes(s))return json(res,400,{error:'Choose pending, approved or rejected.'});
 const {rows:[m]}=await db().query('update members set status=$1 where id=$2 returning name,email',[s,int(req.query?.id)]);if(!m)return json(res,404,{error:'Member not found.'});
 if(s!=='pending')await sendMail({to:m.email,subject:'Your ACM application',text:`Hi ${m.name},\n\nYour application to the ACM Society was ${s}.\n\nACM Society, Qarshi University`});
 json(res,200,{ok:true})};
export const DELETE=async(req,res)=>{const r=await db().query('delete from members where id=$1',[int(req.query?.id)]);json(res,r.rowCount?200:404,r.rowCount?{ok:true}:{error:'Not found.'})};

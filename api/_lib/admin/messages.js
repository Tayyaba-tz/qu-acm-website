import {db} from '../db.js';import {json} from '../http.js';
const int=v=>{const n=Number(v);return Number.isInteger(n)&&n>0?n:0};
export const GET=async(req,res)=>json(res,200,{messages:(await db().query('select id,name,email,subject,message,is_read,created_at from contact_messages order by created_at desc')).rows});
export const PATCH=async(req,res)=>{if(typeof req.json.is_read!=='boolean')return json(res,400,{error:'is_read must be true or false.'});
 const r=await db().query('update contact_messages set is_read=$1 where id=$2',[req.json.is_read,int(req.query?.id)]);json(res,r.rowCount?200:404,r.rowCount?{ok:true}:{error:'Not found.'})};
export const DELETE=async(req,res)=>{const r=await db().query('delete from contact_messages where id=$1',[int(req.query?.id)]);json(res,r.rowCount?200:404,r.rowCount?{ok:true}:{error:'Not found.'})};

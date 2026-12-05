import {db} from '../db.js';import {json,pick,isDup} from '../http.js';import {hashPassword} from '../auth.js';import {validate,adminCreateRules,min,max} from '../../../shared/rules.js';
const int=v=>{const n=Number(v);return Number.isInteger(n)&&n>0?n:0};
export const GET=async(req,res)=>json(res,200,{admins:(await db().query('select id,name,email,role,active,created_at from admins order by id')).rows});
export const POST=async(req,res)=>{const d=pick(req.json,['name','email','role','password']);const errors=validate(adminCreateRules,d);if(Object.keys(errors).length)return json(res,400,{errors});
 try{await db().query('insert into admins(name,email,password_hash,role) values($1,$2,$3,$4)',[d.name,d.email,hashPassword(d.password),d.role])}
 catch(e){if(isDup(e))return json(res,409,{error:'An admin with this email already exists.'});throw e}json(res,201,{ok:true})};
export const PATCH=async(req,res)=>{const i=int(req.query?.id),b=req.json;
 const {rows:[t]}=await db().query('select id from admins where id=$1',[i]);if(!t)return json(res,404,{error:'Admin not found.'});
 if(i===req.admin.id&&((b.active!==undefined&&b.active!==true)||(b.role!==undefined&&b.role!==req.admin.role)))return json(res,400,{error:'You cannot deactivate yourself or change your own role.'});
 if(b.role!==undefined){if(!['super_admin','editor'].includes(b.role))return json(res,400,{error:'Invalid role.'});await db().query('update admins set role=$1 where id=$2',[b.role,i])}
 if(b.active!==undefined){if(typeof b.active!=='boolean')return json(res,400,{error:'Invalid value.'});await db().query('update admins set active=$1 where id=$2',[b.active,i])}
 if(b.password!==undefined){const m=min(10,'Password')(b.password)||max(200)(b.password);if(typeof b.password!=='string'||m)return json(res,400,{error:m||'Invalid password.'});await db().query('update admins set password_hash=$1 where id=$2',[hashPassword(b.password),i])}
 json(res,200,{ok:true})};

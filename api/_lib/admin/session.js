import {db} from '../db.js';import {json,allowed,tooMany} from '../http.js';import {verifyLogin,makeCookie,clearCookie} from '../auth.js';
const pub=a=>({id:a.id,name:a.name,email:a.email,role:a.role});
export const POST=async(req,res)=>{
 if(!await allowed(req,'login',8,15))return tooMany(res);
 const e=typeof req.json.email==='string'?req.json.email.trim().toLowerCase():'',pw=typeof req.json.password==='string'&&req.json.password.length<=200?req.json.password:'';
 const {rows:[a]}=await db().query('select * from admins where lower(email)=$1',[e]);
 if(!(verifyLogin(pw,a?.password_hash)&&a?.active))return json(res,401,{error:'Wrong email or password.'});
 res.setHeader('Set-Cookie',makeCookie(req,a));json(res,200,{admin:pub(a)})};
export const GET=(req,res)=>json(res,200,{admin:pub(req.admin)});
export const DELETE=(req,res)=>{res.setHeader('Set-Cookie',clearCookie);json(res,200,{ok:true})};

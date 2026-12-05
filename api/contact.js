import {db} from './_lib/db.js';import {route,json,pick,allowed,tooMany} from './_lib/http.js';import {validate,contactRules} from '../shared/rules.js';
export default route({POST:async(req,res)=>{
 const b=req.json;if(b.website)return json(res,201,{ok:true});
 if(!await allowed(req,'contact',5,10))return tooMany(res);
 const d=pick(b,['name','email','subject','message']);const errors=validate(contactRules,d);if(Object.keys(errors).length)return json(res,400,{errors});
 await db().query('insert into contact_messages(name,email,subject,message) values($1,$2,$3,$4)',[d.name,d.email,d.subject,d.message]);json(res,201,{ok:true})}});

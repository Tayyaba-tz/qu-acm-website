import {db} from './_lib/db.js';import {route,json,pick,allowed,tooMany,isDup} from './_lib/http.js';
import {validate,joinRules} from '../shared/rules.js';import {sendMail} from './_lib/mail.js';
const domain=()=>(process.env.MEMBER_EMAIL_DOMAIN||'qu.edu.pk').toLowerCase();
export default route({POST:async(req,res)=>{
 const b=req.json;if(b.website)return json(res,201,{ok:true});
 if(!await allowed(req,'join',15,10))return tooMany(res);
 const d=pick(b,['name','email','phone','student_id','department','semester','interest','statement','agree']);
 const errors=validate(joinRules(domain()),d);if(Object.keys(errors).length)return json(res,400,{errors});
 try{await db().query(`insert into members(name,email,phone,student_id,department,semester,interest,statement) values($1,$2,$3,$4,$5,$6,$7,$8)`,
  [d.name,d.email,d.phone,d.student_id,d.department,d.semester,d.interest,d.statement])}
 catch(e){if(isDup(e))return json(res,409,{error:'An application with this email or student ID already exists.'});throw e}
 await sendMail({to:d.email,subject:'Your ACM application was received',text:`Hi ${d.name},\n\nThanks for applying to the ACM Society. We will review your application and contact you.\n\nACM Society, Qarshi University`});
 json(res,201,{ok:true})}});

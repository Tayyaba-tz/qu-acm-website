import {db,STATE} from './_lib/db.js';import {route,json,pick,allowed,tooMany,isDup} from './_lib/http.js';
import {validate,eventRegRules} from '../shared/rules.js';import {sendMail} from './_lib/mail.js';
export default route({POST:async(req,res)=>{
 const b=req.json;if(b.website)return json(res,201,{ok:true});
 if(!await allowed(req,'reg',30,10))return tooMany(res);
 const id=Number.isInteger(b.event_id)?b.event_id:0;
 const {rows:[ev]}=await db().query(`select id,title,fee_pkr,${STATE} as state from events where id=$1 and status<>'draft'`,[id]);
 if(!ev||ev.state!=='Registration Open')return json(res,400,{errors:{event_id:'This event is not open for registration'}});
 const d=pick(b,['name','email','phone','university','paid_claimed','payment_ref']);d.event_id=String(ev.id);
 const errors=validate(eventRegRules(ev.fee_pkr),d);if(Object.keys(errors).length)return json(res,400,{errors});
 const claimed=ev.fee_pkr>0&&d.paid_claimed;
 try{await db().query(`insert into event_registrations(event_id,name,email,phone,university,paid_claimed,payment_ref,payment_status) values($1,$2,$3,$4,$5,$6,$7,$8)`,
  [ev.id,d.name,d.email,d.phone,d.university,claimed,claimed&&d.payment_ref?d.payment_ref:null,claimed?'claimed':'not_required'])}
 catch(e){if(isDup(e))return json(res,409,{error:'This email is already registered for this event.'});throw e}
 await sendMail({to:d.email,subject:`Registration received: ${ev.title}`,text:`Hi ${d.name},\n\nWe received your registration for ${ev.title}.${claimed?' The society will check your payment and confirm it.':''}\n\nACM Society, Qarshi University`});
 json(res,201,{ok:true})}});

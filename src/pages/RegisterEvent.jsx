import {useEffect} from 'react';import {useSearchParams} from 'react-router-dom';import Field,{Hp,Submit,Result} from '../components/Field.jsx';
import {useForm,useEvents,useSettings,eventRegRules} from '../lib.js';import {isOpen} from '../data.js';
export default function RegisterEvent(){
 const S=useSettings(),s=useEvents(),open=s.events.filter(isOpen),pre=useSearchParams()[0].get('event');
 const fee=id=>open.find(e=>String(e.id)===String(id))?.fee_pkr||0;
 const f=useForm({event_id:open.some(e=>String(e.id)===pre)?pre:'',name:'',email:'',phone:'',university:'',paid_claimed:false,payment_ref:''},v=>eventRegRules(fee(v.event_id)),'/api/event-registrations',v=>({...v,event_id:Number(v.event_id)}));
 const ev=open.find(e=>String(e.id)===String(f.values.event_id));
 useEffect(()=>{if(!s.loading&&open.some(e=>String(e.id)===pre))f.set('event_id',pre)},[s.loading]);
 return <section className="wrap sec narrow"><h1>Register for an event</h1><p className="lead">Open to students of any university.</p>
 {s.loading?<p className="mut" role="status">Loading events...</p>:s.error?<div className="notice bad" role="alert">{s.error}</div>:open.length?
 <form onSubmit={f.submit} noValidate><Hp f={f}/>
  <Field form={f} name="event_id" label="Event" type="select" options={open.map(e=>({value:String(e.id),label:e.title}))}/>
  <Field form={f} name="name" label="Full name" autoComplete="name"/>
  <Field form={f} name="email" label="Email" type="email" autoComplete="email"/>
  <Field form={f} name="phone" label="Mobile number" type="tel" autoComplete="tel" hint="Example: 0300 1234567"/>
  <Field form={f} name="university" label="University"/>
  {ev&&(ev.fee_pkr?<fieldset className="pay"><legend>Fee: Rs. {ev.fee_pkr}</legend><p>{S.payment_note}</p>
   <Field form={f} name="paid_claimed" type="checkbox" label="I have paid the fee"/>
   <Field form={f} name="payment_ref" label="Transaction reference (optional)" hint="This helps the society check your payment."/>
   <p className="mut">The society will check your payment for each registration.</p></fieldset>:<p className="mut">This event is free.</p>)}
  <Submit f={f} label="Register"/><Result f={f} ok="You are registered. We received your details, and the society will check any payment."/></form>
 :<div className="empty"><h2 className="ch">No events are open for registration</h2><p>Check the events page again soon.</p></div>}</section>;
}

// One set of rules, used in the browser (for fast feedback) and on the server (the real check).
import {DEPARTMENTS,SEMESTERS,INTERESTS,CATEGORIES} from './lists.js';
const s=v=>String(v??'').trim();
export const req=l=>v=>s(v)?'':`${l} is required`;
export const email=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s(v))&&s(v).length<=254?'':'Enter a valid email address';
export const phone=v=>/^(\+92|0)?3\d{9}$/.test(s(v).replace(/[\s-]/g,''))?'':'Enter a valid mobile number, like 0300 1234567';
export const min=(n,l)=>v=>s(v).length>=n?'':`${l} needs at least ${n} characters`;
export const max=n=>v=>s(v).length<=n?'':`Use at most ${n} characters`;
export const oneOf=(list,l)=>v=>list.includes(s(v))?'':`Choose a valid ${l}`;
export const validate=(rules,values)=>{const e={};for(const k in rules)for(const r of rules[k]){const m=r(values[k],values);if(m){e[k]=m;break}}return e};
export const contactRules={name:[req('Name'),max(100)],email:[req('Email'),email],subject:[req('Subject'),max(150)],message:[req('Message'),min(10,'Message'),max(2000)]};
export const joinRules=domain=>({name:[req('Full name'),max(100)],email:[req('University email'),email,v=>s(v).toLowerCase().endsWith('@'+domain)?'':`Use your university email ending in @${domain}`],
 phone:[req('Phone'),phone],student_id:[req('Student ID'),max(30)],department:[req('Department'),oneOf(DEPARTMENTS,'department')],semester:[req('Semester'),oneOf(SEMESTERS,'semester')],
 interest:[req('Interest'),oneOf(INTERESTS,'interest')],statement:[req('This answer'),min(30,'This answer'),max(1500)],agree:[v=>v===true?'':'You need to agree before applying']});
export const eventRegRules=fee=>({event_id:[req('Event')],name:[req('Full name'),max(100)],email:[req('Email'),email],phone:[req('Phone'),phone],university:[req('University'),max(120)],
 paid_claimed:[v=>fee>0&&v!==true?'Tick this box once you have paid the fee':''],payment_ref:[max(60)]});
export const eventRules={title:[req('Title'),max(150)],category:[oneOf(CATEGORIES,'category')],description:[req('Description'),max(2000)],
 starts_at:[v=>/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(s(v))&&!isNaN(Date.parse(s(v)))?'':'Choose a valid date and time'],location:[req('Location'),max(150)],
 fee_pkr:[v=>/^\d{1,6}$/.test(s(v))&&+s(v)<=100000?'':'Enter a fee from 0 to 100000'],
 deadline:[v=>/^\d{4}-\d\d-\d\d$/.test(s(v))&&!isNaN(Date.parse(s(v)))?'':'Choose a valid date',(v,a)=>s(v)<=s(a.starts_at).slice(0,10)?'':'Deadline must be on or before the event day'],
 status:[oneOf(['draft','published','cancelled'],'status')]};
export const adminCreateRules={name:[req('Name'),max(100)],email:[req('Email'),email],role:[oneOf(['super_admin','editor'],'role')],password:[req('Password'),min(10,'Password'),max(200)]};

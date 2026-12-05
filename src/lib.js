import {useEffect,useState} from 'react';import {validate} from '../shared/rules.js';import {CONTACT,PAYMENT_NOTE} from './config.js';
export * from '../shared/rules.js';
const DEF={contact_email:CONTACT.email,contact_phone:CONTACT.phone,contact_address:CONTACT.address,contact_office:CONTACT.room,payment_note:PAYMENT_NOTE,
 about_1:'[Placeholder] We are a student-run society that helps computing students grow their technical and teamwork skills. Replace this text with the real society description.',
 about_2:'[Placeholder] Our mission is to make hands-on learning easy to reach for every student, in any year and any program.'};
let sc;
export const useSettings=()=>{const [s,setS]=useState(sc||DEF);
 useEffect(()=>{if(sc)return;fetch('/api/settings').then(r=>r.ok?r.json():Promise.reject()).then(j=>{sc={...DEF,...Object.fromEntries(Object.entries(j.settings).filter(([,v])=>v))};setS(sc)}).catch(()=>{})},[]);return s};
let cache;
export const useEvents=()=>{
 const [s,setS]=useState({events:cache||[],loading:!cache,error:''});
 useEffect(()=>{if(cache)return;
  fetch('/api/events').then(r=>r.ok?r.json():Promise.reject()).then(j=>{cache=j.events;setS({events:cache,loading:false,error:''})})
  .catch(()=>setS({events:[],loading:false,error:'Could not load events. Please try again later.'}))},[]);
 return s};
export const useForm=(init,rules,url,map)=>{
 const blank={...init,website:''},[values,setValues]=useState(blank),[errors,setErrors]=useState({}),[status,setStatus]=useState('idle'),[msg,setMsg]=useState('');
 const set=(k,v)=>{setValues(s=>({...s,[k]:v}));if(status!=='sending'){setStatus('idle');setMsg('')}};
 const submit=async e=>{e.preventDefault();if(status==='sending')return;
  const er=validate(typeof rules==='function'?rules(values):rules,values);setErrors(er);
  if(Object.keys(er).length){setStatus('idle');setTimeout(()=>document.querySelector('[aria-invalid="true"]')?.focus(),0);return}
  setStatus('sending');setMsg('');
  try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(map?map(values):values)});
   const j=await r.json().catch(()=>({}));
   if(r.ok){setStatus('done');setValues(blank)}
   else{setStatus('fail');setErrors(j.errors||{});setMsg(j.error||(j.errors?'Please fix the highlighted fields.':'Something went wrong. Please try again.'))}}
  catch{setStatus('fail');setMsg('Could not reach the server. Check your connection and try again.')}};
 return {values,errors,set,submit,status,msg};
};

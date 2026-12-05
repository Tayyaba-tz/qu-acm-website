import {useCallback,useEffect,useState} from 'react';
export async function call(method,url,body){
 const r=await fetch(url,{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin'});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(new Error(j.error||'Something went wrong'),{status:r.status,errors:j.errors});return j}
export const useLoad=url=>{
 const [s,setS]=useState({data:null,error:'',loading:true});
 const load=useCallback(()=>call('GET',url).then(d=>setS({data:d,error:'',loading:false})).catch(e=>setS({data:null,error:e.message,loading:false})),[url]);
 useEffect(()=>{load()},[load]);return {...s,reload:load}};

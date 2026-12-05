import {useEffect,useState} from 'react';import {NavLink,Outlet,Route,Routes,useNavigate} from 'react-router-dom';
import {call} from './api.js';import Field,{Hp} from '../components/Field.jsx';
import {Dashboard,EventsAdmin,Registrations,Members,Messages,Admins,Settings} from './pages.jsx';
function Login(){
 const nav=useNavigate(),[v,setV]=useState({email:'',password:''}),[err,setErr]=useState(''),[busy,setBusy]=useState(false);
 const f={values:v,errors:{},set:(k,x)=>setV(s=>({...s,[k]:x}))};
 const go=async e=>{e.preventDefault();setBusy(true);setErr('');try{await call('POST','/api/admin/session',v);nav('/admin')}catch(x){setErr(x.message)}setBusy(false)};
 useEffect(()=>{document.title='Admin sign in'},[]);
 return <main className="wrap sec narrow"><h1>Admin sign in</h1><form onSubmit={go}>
  <Field form={f} name="email" label="Email" type="email" autoComplete="username"/><Field form={f} name="password" label="Password" type="password" autoComplete="current-password"/>
  <button className="btn" disabled={busy}>{busy?'Signing in...':'Sign in'}</button>{err&&<div className="notice bad" role="alert">{err}</div>}</form></main>;
}
function AdminLayout(){
 const nav=useNavigate(),[admin,setAdmin]=useState(null);
 useEffect(()=>{call('GET','/api/admin/session').then(j=>setAdmin(j.admin)).catch(()=>nav('/admin/login',{replace:true}))},[]);
 useEffect(()=>{const m=document.createElement('meta');m.name='robots';m.content='noindex';document.head.append(m);document.title='Admin dashboard';return()=>m.remove()},[]);
 if(!admin)return <p className="wrap sec mut" role="status">Loading...</p>;
 const sup=admin.role==='super_admin';
 const L=[['/admin','Dashboard',1],['/admin/events','Events',1],['/admin/registrations','Registrations',1],['/admin/members','Members',1],['/admin/messages','Messages',1],['/admin/admins','Admins',sup],['/admin/settings','Settings',sup]].filter(x=>x[2]);
 const out=async()=>{await call('DELETE','/api/admin/session').catch(()=>{});nav('/admin/login')};
 return <div className="adm"><aside><strong>ACM Admin</strong><p className="mut">{admin.name}<br/>{sup?'Super Admin':'Editor'}</p>
  <nav aria-label="Admin">{L.map(([to,t])=><NavLink key={to} to={to} end={to==='/admin'}>{t}</NavLink>)}</nav>
  <a href="/">View public site</a><button className="btn ghost sm" onClick={out}>Sign out</button></aside>
  <main className="admmain"><Outlet context={{admin,sup}}/></main></div>;
}
export default function AdminApp(){return <Routes><Route path="login" element={<Login/>}/><Route element={<AdminLayout/>}>
 <Route index element={<Dashboard/>}/><Route path="events" element={<EventsAdmin/>}/><Route path="registrations" element={<Registrations/>}/>
 <Route path="members" element={<Members/>}/><Route path="messages" element={<Messages/>}/><Route path="admins" element={<Admins/>}/><Route path="settings" element={<Settings/>}/></Route></Routes>}

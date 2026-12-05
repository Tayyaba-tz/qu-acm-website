import {useState} from 'react';import {Link,useOutletContext} from 'react-router-dom';
import Field from '../components/Field.jsx';import {call,useLoad} from './api.js';import {CATEGORIES,fmt} from '../data.js';
import {validate,eventRules,adminCreateRules} from '../../shared/rules.js';
const Wait=({s})=>s.loading?<p className="mut" role="status">Loading...</p>:s.error?<div className="notice bad" role="alert">{s.error}</div>:null;
const useAct=reload=>{const [err,setErr]=useState('');return [err,async(fn,ask)=>{if(ask&&!confirm(ask))return;try{setErr('');await fn();await reload()}catch(e){setErr(e.message)}}]};
const Err=({e})=>e?<div className="notice bad" role="alert">{e}</div>:null;
const Table=({head,children})=><div className="tbl"><table><thead><tr>{head.map((h,i)=><th key={i} scope="col">{h||<span className="sr">Actions</span>}</th>)}</tr></thead><tbody>{children}</tbody></table></div>;
const sendBtn=(label,fn,cls='btn sm ghost')=><button type="button" className={cls} onClick={fn}>{label}</button>;

export function Dashboard(){
 const s=useLoad('/api/admin/stats'),d=s.data;
 const C=d&&[['Applications to review',d.pending_members,'/admin/members'],['Payments to check',d.payments_to_check,'/admin/registrations'],['Unread messages',d.unread_messages,'/admin/messages'],['Published events',d.events,'/admin/events'],['Event registrations',d.registrations,'/admin/registrations'],['Members',d.members,'/admin/members']];
 return <><h1>Dashboard</h1><Wait s={s}/><div className="grid g3">{C&&C.map(([t,n,to])=><Link key={t} to={to} className="card stat"><b>{n}</b><span>{t}</span></Link>)}</div></>;
}

const blank={title:'',category:'',description:'',starts_at:'',location:'',fee_pkr:'0',deadline:'',status:'draft',agenda:''};
export function EventsAdmin(){
 const {sup}=useOutletContext(),s=useLoad('/api/admin/events'),[ed,setEd]=useState(null),[v,setV]=useState(blank),[er,setEr]=useState({}),[err,act]=useAct(s.reload);
 const f={values:v,errors:er,set:(k,x)=>setV(o=>({...o,[k]:x}))};
 const open=e=>{setEr({});setEd(e?e.id:0);setV(e?{...e,starts_at:e.starts_local,fee_pkr:String(e.fee_pkr),agenda:e.agenda.join('\n')}:blank)};
 const save=e=>{e.preventDefault();const body={...v,agenda:v.agenda.split('\n')},x=validate(eventRules,body);setEr(x);if(Object.keys(x).length)return;
  act(async()=>{try{await(ed?call('PATCH','/api/admin/events?id='+ed,body):call('POST','/api/admin/events',body));setEd(null)}catch(z){if(z.errors)setEr(z.errors);throw z}})};
 return <><h1>Events</h1><Err e={err}/><Wait s={s}/>
 {ed===null?<><button className="btn" onClick={()=>open()}>Add event</button>
  {s.data&&<Table head={['Title','Date','Status','Fee','Registered','']}>{s.data.events.map(e=><tr key={e.id}><td>{e.title}</td><td>{fmt(e.starts_at||e.starts_local)}</td><td>{e.status==='draft'?'Draft':e.state}</td><td>{e.fee_pkr||'Free'}</td><td>{e.registrations}</td>
   <td className="row">{sendBtn('Edit',()=>open(e))}{sup&&sendBtn('Delete',()=>act(()=>call('DELETE','/api/admin/events?id='+e.id),`Delete "${e.title}" and its registrations?`))}</td></tr>)}</Table>}</>
 :<form onSubmit={save} noValidate className="narrow"><h2>{ed?'Edit event':'New event'}</h2>
  <Field form={f} name="title" label="Title"/><Field form={f} name="category" label="Category" type="select" options={CATEGORIES}/>
  <Field form={f} name="description" label="Description" type="textarea"/><Field form={f} name="starts_at" label="Date and time (Pakistan time)" type="datetime-local"/>
  <Field form={f} name="location" label="Location"/><Field form={f} name="fee_pkr" label="Fee in PKR (0 for free)" type="number" min="0"/>
  <Field form={f} name="deadline" label="Registration deadline" type="date"/><Field form={f} name="status" label="Status" type="select" options={[{value:'draft',label:'Draft (hidden)'},{value:'published',label:'Published'},{value:'cancelled',label:'Cancelled'}]}/>
  <Field form={f} name="agenda" label="Agenda (one item per line)" type="textarea"/>
  <div className="row"><button className="btn">Save</button>{sendBtn('Cancel',()=>setEd(null))}</div></form>}</>;
}
const PS={not_required:'No fee',claimed:'Paid (to check)',verified:'Verified',rejected:'Rejected'};
export function Registrations(){
 const {sup}=useOutletContext(),[ev,setEv]=useState(''),evs=useLoad('/api/admin/events'),s=useLoad('/api/admin/registrations'+(ev?'?event_id='+ev:'')),[err,act]=useAct(s.reload);
 const set=(id,p)=>act(()=>call('PATCH','/api/admin/registrations?id='+id,{payment_status:p}));
 return <><h1>Registrations</h1><Err e={err}/>
 <div className="filters"><label>Event<select value={ev} onChange={e=>setEv(e.target.value)}><option value="">All events</option>{evs.data&&evs.data.events.map(e=><option key={e.id} value={e.id}>{e.title}</option>)}</select></label>
  {sup&&<a className="btn ghost sm" href={'/api/admin/registrations?format=csv'+(ev?'&event_id='+ev:'')}>Download CSV</a>}</div><Wait s={s}/>
 {s.data&&(s.data.registrations.length?<Table head={['Name','Event','Contact','University','Fee','Payment','Reference','']}>{s.data.registrations.map(r=><tr key={r.id}><td>{r.name}</td><td>{r.event_title}</td><td>{r.email}<br/>{r.phone}</td><td>{r.university}</td><td>{r.fee_pkr||'Free'}</td><td>{PS[r.payment_status]}</td><td>{r.payment_ref||'-'}</td>
  <td className="row">{sup&&r.payment_status!=='not_required'&&<>{r.payment_status!=='verified'&&sendBtn('Verify',()=>set(r.id,'verified'),'btn sm')}{r.payment_status!=='rejected'&&sendBtn('Reject',()=>set(r.id,'rejected'))}</>}</td></tr>)}</Table>:<div className="empty"><h2 className="ch">No registrations yet</h2></div>)}</>;
}
export function Members(){
 const {sup}=useOutletContext(),[st,setSt]=useState(''),s=useLoad('/api/admin/members'+(st?'?status='+st:'')),[err,act]=useAct(s.reload);
 return <><h1>Members</h1><Err e={err}/><div className="filters"><label>Status<select value={st} onChange={e=>setSt(e.target.value)}><option value="">All</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></label></div><Wait s={s}/>
 {s.data&&(s.data.members.length?<div className="grid">{s.data.members.map(m=><article className="card" key={m.id}><div className="row sp"><h2 className="ch">{m.name}</h2><span className="tag">{m.status}</span></div>
  <p className="mut">{m.email} | {m.phone} | ID {m.student_id}<br/>{m.department}, semester {m.semester} | Interest: {m.interest}<br/>Applied {fmt(m.created_at)}</p><p>{m.statement}</p>
  {sup&&<div className="row">{m.status!=='approved'&&sendBtn('Approve',()=>act(()=>call('PATCH','/api/admin/members?id='+m.id,{status:'approved'})),'btn sm')}{m.status!=='rejected'&&sendBtn('Reject',()=>act(()=>call('PATCH','/api/admin/members?id='+m.id,{status:'rejected'})))}{sendBtn('Delete',()=>act(()=>call('DELETE','/api/admin/members?id='+m.id),'Delete this application?'))}</div>}</article>)}</div>:<div className="empty"><h2 className="ch">No applications</h2></div>)}</>;
}
export function Messages(){
 const {sup}=useOutletContext(),s=useLoad('/api/admin/messages'),[err,act]=useAct(s.reload);
 return <><h1>Messages</h1><Err e={err}/><Wait s={s}/>
 {s.data&&(s.data.messages.length?s.data.messages.map(m=><details className="card msg" key={m.id}><summary className={m.is_read?'':'unread'}>{m.subject} <span className="mut">from {m.name}, {fmt(m.created_at)}</span></summary>
  <p className="mut">{m.email}</p><p className="pre">{m.message}</p><div className="row">{sendBtn(m.is_read?'Mark unread':'Mark read',()=>act(()=>call('PATCH','/api/admin/messages?id='+m.id,{is_read:!m.is_read})))}
  {sup&&sendBtn('Delete',()=>act(()=>call('DELETE','/api/admin/messages?id='+m.id),'Delete this message?'))}</div></details>):<div className="empty"><h2 className="ch">No messages</h2></div>)}</>;
}
function AdminRow({a,me,act}){
 const [pw,setPw]=useState(''),url='/api/admin/admins?id='+a.id;
 return <tr><td>{a.name}</td><td>{a.email}</td><td>{me?(a.role==='super_admin'?'Super Admin':'Editor'):<select aria-label={'Role for '+a.name} value={a.role} onChange={e=>act(()=>call('PATCH',url,{role:e.target.value}))}><option value="super_admin">Super Admin</option><option value="editor">Editor</option></select>}</td>
  <td>{a.active?'Active':'Inactive'}</td><td className="row">{!me&&sendBtn(a.active?'Deactivate':'Activate',()=>act(()=>call('PATCH',url,{active:!a.active})))}
  <input aria-label={'New password for '+a.name} type="password" placeholder="New password" value={pw} onChange={e=>setPw(e.target.value)} className="pwin"/>{sendBtn('Reset',()=>act(async()=>{await call('PATCH',url,{password:pw});setPw('')}))}</td></tr>;
}
export function Admins(){
 const {admin}=useOutletContext(),s=useLoad('/api/admin/admins'),[err,act]=useAct(s.reload),[v,setV]=useState({name:'',email:'',role:'editor',password:''}),[er,setEr]=useState({});
 const f={values:v,errors:er,set:(k,x)=>setV(o=>({...o,[k]:x}))};
 const add=e=>{e.preventDefault();const x=validate(adminCreateRules,v);setEr(x);if(Object.keys(x).length)return;
  act(async()=>{try{await call('POST','/api/admin/admins',v);setV({name:'',email:'',role:'editor',password:''})}catch(z){if(z.errors)setEr(z.errors);throw z}})};
 return <><h1>Admins</h1><Err e={err}/><Wait s={s}/>
 {s.data&&<Table head={['Name','Email','Role','Status','Actions']}>{s.data.admins.map(a=><AdminRow key={a.id} a={a} me={a.id===admin.id} act={act}/>)}</Table>}
 <form onSubmit={add} noValidate className="narrow"><h2>Add an admin</h2><Field form={f} name="name" label="Name"/><Field form={f} name="email" label="Email" type="email"/>
  <Field form={f} name="role" label="Role" type="select" options={[{value:'editor',label:'Editor'},{value:'super_admin',label:'Super Admin'}]}/><Field form={f} name="password" label="Password (10 or more characters)" type="password" autoComplete="new-password"/><button className="btn">Add admin</button></form></>;
}
const SK=[['contact_email','Society email'],['contact_phone','Phone'],['contact_address','Address'],['contact_office','Office or room'],['payment_note','Payment instructions for event fees','textarea'],['about_1','About text, paragraph 1','textarea'],['about_2','About text, paragraph 2','textarea']];
export function Settings(){
 const s=useLoad('/api/admin/settings'),[v,setV]=useState(null),[er,setEr]=useState({}),[msg,setMsg]=useState('');
 if(s.data&&!v)setV(s.data.settings);
 const f={values:v||{},errors:er,set:(k,x)=>{setMsg('');setV(o=>({...o,[k]:x}))}};
 const save=async e=>{e.preventDefault();try{setEr({});await call('PATCH','/api/admin/settings',v);setMsg('Saved.')}catch(z){setEr(z.errors||{});setMsg(z.message)}};
 return <><h1>Settings</h1><p className="lead">These texts appear on the public site. Empty fields show a placeholder.</p><Wait s={s}/>
 {v&&<form onSubmit={save} noValidate className="narrow">{SK.map(([k,l,t])=><Field key={k} form={{...f,values:{...f.values,[k]:f.values[k]||''}}} name={k} label={l} type={t||'text'}/>)}<button className="btn">Save settings</button>{msg&&<div className={'notice'+(msg==='Saved.'?'':' bad')} role="status">{msg}</div>}</form>}</>;
}

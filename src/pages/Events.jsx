import {useMemo,useState} from 'react';import {Link,useParams} from 'react-router-dom';
import {CATEGORIES,fmt,isOpen} from '../data.js';import {useEvents} from '../lib.js';
const Fee=({e})=>e.fee_pkr?`Rs. ${e.fee_pkr}`:'Free';
const cls=s=>'st '+s.replace(' ','');
const Wait=({s})=>s.loading?<p className="mut" role="status">Loading events...</p>:s.error?<div className="notice bad" role="alert">{s.error}</div>:null;
export default function Events(){
 const s=useEvents(),[q,setQ]=useState(''),[cat,setCat]=useState(''),[st,setSt]=useState('');
 const list=useMemo(()=>s.events.filter(e=>(!cat||e.category===cat)&&(!st||e.state===st)&&e.title.toLowerCase().includes(q.toLowerCase())),[s.events,q,cat,st]);
 return <section className="wrap sec"><h1>Events</h1><p className="lead">Workshops, talks and competitions. Events marked "Sample" are demo data.</p>
 <div className="filters"><label>Search<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Event name"/></label>
  <label>Category<select value={cat} onChange={e=>setCat(e.target.value)}><option value="">All</option>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></label>
  <label>Status<select value={st} onChange={e=>setSt(e.target.value)}><option value="">All</option>{['Registration Open','Upcoming','Completed','Cancelled'].map(c=><option key={c}>{c}</option>)}</select></label></div>
 <Wait s={s}/>
 {!s.loading&&!s.error&&(list.length?<div className="grid g3">{list.map(e=><article className="card" key={e.id}>
  <div className="row sp"><span className="tag">{e.category}</span><span className={cls(e.state)}>{e.state}</span></div>
  <h2 className="ch">{e.title}</h2><p>{e.description}</p><p className="mut">{fmt(e.starts_at)}<br/>{e.location}<br/>Fee: <Fee e={e}/></p>
  <div className="row"><Link to={`/events/${e.id}`}>Details</Link>{isOpen(e)&&<Link className="btn sm" to={`/register-event?event=${e.id}`}>Register</Link>}</div></article>)}</div>
 :<div className="empty"><h2 className="ch">No events match</h2><p>Clear the search or change the filters to see more events.</p></div>)}</section>;
}
export function EventDetail(){
 const s=useEvents(),e=s.events.find(x=>x.id===+useParams().id);
 if(s.loading||s.error)return <section className="wrap sec"><Wait s={s}/></section>;
 if(!e)return <section className="wrap sec"><h1>Event not found</h1><Link to="/events">Back to events</Link></section>;
 return <section className="wrap sec narrow"><Link to="/events">Back to events</Link><h1>{e.title}</h1>
 <p><span className="tag">{e.category}</span> <span className={cls(e.state)}>{e.state}</span></p><p className="lead">{e.description}</p>
 <dl className="facts"><dt>Date and time</dt><dd>{fmt(e.starts_at)}</dd><dt>Location</dt><dd>{e.location}</dd><dt>Fee</dt><dd><Fee e={e}/></dd><dt>Register by</dt><dd>{e.deadline}</dd></dl>
 <h2>Agenda</h2><ul>{e.agenda.map(a=><li key={a}>{a}</li>)}</ul>
 {isOpen(e)?<Link className="btn" to={`/register-event?event=${e.id}`}>Register for this event</Link>:<p className="mut">Registration is not open for this event.</p>}</section>;
}

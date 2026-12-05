import {Link} from 'react-router-dom';import Network from '../components/Network.jsx';
import {ACTIVITIES,BENEFITS,fmt} from '../data.js';import {useEvents,useSettings} from '../lib.js';
export default function Home(){
 const S=useSettings(),{events}=useEvents(),next=events.filter(e=>e.state==='Registration Open'||e.state==='Upcoming').slice(0,3);
 return <>
 <section className="hero"><Network/><div className="wrap heroin">
  <p className="prompt" aria-hidden="true"><span>acm@qarshi</span>:~$ <b className="type">join --society</b><i className="cur"/></p>
  <h1>Learn computing by building things together</h1>
  <p className="lead">The ACM Society at Qarshi University runs workshops, competitions and hackathons for students who want to practise, not just attend lectures.</p>
  <div className="row"><Link className="btn" to="/join">Join ACM</Link><Link className="btn ghost" to="/events">See events</Link></div></div></section>
 <section className="wrap sec"><h2>About the society</h2>
  <div className="two"><p>{S.about_1}</p>
  <p>{S.about_2}</p></div></section>
 <section className="wrap sec"><h2>What we do</h2>
  <ul className="grid g4 plain">{ACTIVITIES.map(([t,d])=><li className="card" key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul></section>
 <section className="wrap sec"><h2>Coming up</h2>{!next.length&&<p className="mut">No upcoming events yet.</p>}
  <div className="grid g3">{next.map(e=><article className="card" key={e.id}><span className="tag">{e.category}</span><h3>{e.title}</h3>
   <p className="mut">{fmt(e.starts_at)}<br/>{e.location}</p><Link to={`/events/${e.id}`}>View details</Link></article>)}</div></section>
 <section className="wrap sec"><h2>Why join</h2><ul className="grid g3 plain">{BENEFITS.map(b=><li className="mono-li" key={b}>{b}</li>)}</ul></section>
 <section className="wrap sec cta"><h2>Ready to start?</h2><p>Membership is for Qarshi University students. Events are open to students of any university.</p>
  <div className="row"><Link className="btn" to="/join">Join ACM</Link><Link className="btn ghost" to="/register-event">Register for an event</Link></div></section></>;
}

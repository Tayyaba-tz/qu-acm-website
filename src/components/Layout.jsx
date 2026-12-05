import {useEffect,useState} from 'react';import {Link,NavLink,Outlet,useLocation} from 'react-router-dom';
import {useSettings} from '../lib.js';
const NAV=[['/','Home'],['/events','Events'],['/register-event','Register for an Event'],['/contact','Contact Us']];
export default function Layout(){
 const [open,setOpen]=useState(false),loc=useLocation(),S=useSettings();
 useEffect(()=>{setOpen(false);scrollTo(0,0)},[loc.pathname]);
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <header className="hdr"><div className="wrap bar">
  <Link to="/" className="brand"><span className="logo" aria-label="Logo placeholder">Logo</span><span>ACM Society<small>Qarshi University</small></span></Link>
  <button className="burger" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
  <nav id="nav" className={open?'open':''} aria-label="Main">
   {NAV.map(([to,t])=><NavLink key={to} to={to} end={to==='/'}>{t}</NavLink>)}
   <Link className="btn" to="/join">Join ACM</Link></nav></div></header>
 <main id="main"><Outlet/></main>
 <footer className="ftr"><div className="wrap fgrid">
  <div><strong>ACM Society - Qarshi University</strong><p>A student society for computing. Details on this site are placeholders until verified.</p></div>
  <div><strong>Quick links</strong>{NAV.map(([to,t])=><Link key={to} to={to}>{t}</Link>)}<Link to="/join">Join ACM</Link></div>
  <div><strong>Contact</strong><p>{S.contact_email}</p><p>{S.contact_address}</p><p>[social links: not set yet]</p></div></div>
  <p className="copy wrap">&copy; {new Date().getFullYear()} ACM Society - Qarshi University. Student society website prototype.</p></footer></>;
}

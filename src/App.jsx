import {lazy,Suspense} from 'react';import {Routes,Route} from 'react-router-dom';import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';import Events,{EventDetail} from './pages/Events.jsx';
import RegisterEvent from './pages/RegisterEvent.jsx';import Join from './pages/Join.jsx';import Contact from './pages/Contact.jsx';
const AdminApp=lazy(()=>import('./admin/index.jsx'));
export default function App(){return <Routes><Route element={<Layout/>}>
 <Route index element={<Home/>}/><Route path="events" element={<Events/>}/><Route path="events/:id" element={<EventDetail/>}/>
 <Route path="register-event" element={<RegisterEvent/>}/><Route path="join" element={<Join/>}/><Route path="contact" element={<Contact/>}/>
 <Route path="*" element={<div className="wrap sec"><h1>Page not found</h1><p>Check the address or go back to the home page.</p></div>}/></Route>
 <Route path="admin/*" element={<Suspense fallback={<p className="wrap sec mut">Loading...</p>}><AdminApp/></Suspense>}/></Routes>}

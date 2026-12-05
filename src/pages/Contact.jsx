import Field,{Hp,Submit,Result} from '../components/Field.jsx';import {useForm,contactRules,useSettings} from '../lib.js';
export default function Contact(){
 const S=useSettings();
 const f=useForm({name:'',email:'',subject:'',message:''},contactRules,'/api/contact');
 return <section className="wrap sec"><h1>Contact us</h1><div className="two">
 <form onSubmit={f.submit} noValidate><Hp f={f}/>
  <Field form={f} name="name" label="Your name" autoComplete="name"/><Field form={f} name="email" label="Email" type="email" autoComplete="email"/>
  <Field form={f} name="subject" label="Subject"/><Field form={f} name="message" label="Message" type="textarea"/>
  <Submit f={f} label="Send message"/><Result f={f} ok="Message sent. Thank you, we will reply soon."/></form>
 <div className="card"><h2>Society details</h2><p>Email: {S.contact_email}</p><p>Phone: {S.contact_phone}</p><p>Address: {S.contact_address}</p><p>Office: {S.contact_office}</p><p className="mut">Map: [not added yet]</p></div></div></section>;
}

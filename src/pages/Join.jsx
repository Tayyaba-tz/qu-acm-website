import Field,{Hp,Submit,Result} from '../components/Field.jsx';import {useForm,joinRules} from '../lib.js';
import {DEPARTMENTS,SEMESTERS,INTERESTS,MEMBER_EMAIL_DOMAIN} from '../config.js';
export default function Join(){
 const f=useForm({name:'',email:'',phone:'',student_id:'',department:'',semester:'',interest:'',statement:'',agree:false},joinRules(MEMBER_EMAIL_DOMAIN),'/api/members');
 return <section className="wrap sec narrow"><h1>Join ACM</h1><p className="lead">Membership is for Qarshi University students. The society reviews each application.</p>
 <form onSubmit={f.submit} noValidate><Hp f={f}/>
  <Field form={f} name="name" label="Full name" autoComplete="name"/>
  <Field form={f} name="email" label="University email" type="email" autoComplete="email" hint={`Must end in @${MEMBER_EMAIL_DOMAIN}`}/>
  <Field form={f} name="phone" label="Mobile number" type="tel" autoComplete="tel"/>
  <Field form={f} name="student_id" label="Student ID"/>
  <Field form={f} name="department" label="Department" type="select" options={DEPARTMENTS}/>
  <Field form={f} name="semester" label="Semester" type="select" options={SEMESTERS}/>
  <Field form={f} name="interest" label="Main interest" type="select" options={INTERESTS}/>
  <Field form={f} name="statement" label="Why do you want to join, and what do you want to learn?" type="textarea"/>
  <Field form={f} name="agree" type="checkbox" label="I agree to be contacted by the society about my application"/>
  <Submit f={f} label="Apply to join"/><Result f={f} ok="Application received. The society will review it and contact you."/></form></section>;
}

export default function Field({label,name,form,type='text',options,hint,...p}){
 const err=form.errors[name],id='f-'+name,v=form.values[name];
 const common={id,name,'aria-invalid':!!err,'aria-describedby':err?id+'-e':undefined,onChange:e=>form.set(name,type==='checkbox'?e.target.checked:e.target.value),...p};
 const opts=(options||[]).map(o=>typeof o==='string'?{value:o,label:o}:o);
 return <div className={'field'+(type==='checkbox'?' check':'')}>
  {type==='checkbox'?<><input type="checkbox" checked={!!v} {...common}/><label htmlFor={id}>{label}</label></>:<>
  <label htmlFor={id}>{label}</label>
  {type==='select'?<select value={v} {...common}><option value="">Select...</option>{opts.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select>
  :type==='textarea'?<textarea rows="4" value={v} {...common}/>:<input type={type} value={v} {...common}/>}</>}
  {hint&&<small>{hint}</small>}{err&&<p className="err" id={id+'-e'} role="alert">{err}</p>}</div>;
}
export const Hp=({f})=><input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.values.website} onChange={e=>f.set('website',e.target.value)}/>;
export const Submit=({f,label})=><button className="btn" type="submit" disabled={f.status==='sending'}>{f.status==='sending'?'Sending...':label}</button>;
export const Result=({f,ok})=>f.status==='done'?<div className="notice" role="status">{ok}</div>:f.status==='fail'&&f.msg?<div className="notice bad" role="alert">{f.msg}</div>:null;

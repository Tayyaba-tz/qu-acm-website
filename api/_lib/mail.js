// Sends mail through Resend only when RESEND_API_KEY and MAIL_FROM are set. Otherwise it does nothing.
export async function sendMail({to,subject,text}){
 const k=process.env.RESEND_API_KEY,from=process.env.MAIL_FROM;if(!k||!from)return false;
 try{const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${k}`,'Content-Type':'application/json'},body:JSON.stringify({from,to,subject,text})});return r.ok}catch{return false}}

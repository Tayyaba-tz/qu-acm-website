import {route,json} from '../_lib/http.js';import {currentAdmin,can} from '../_lib/auth.js';
import * as session from '../_lib/admin/session.js';import * as stats from '../_lib/admin/stats.js';import * as events from '../_lib/admin/events.js';
import * as registrations from '../_lib/admin/registrations.js';import * as members from '../_lib/admin/members.js';import * as messages from '../_lib/admin/messages.js';
import * as admins from '../_lib/admin/admins.js';import * as settings from '../_lib/admin/settings.js';
const R={session,stats,events,registrations,members,messages,admins,settings};
const h=async(req,res)=>{
 const name=req.query?.resource,m=Object.hasOwn(R,String(name))?R[name]:null;if(!m)return json(res,404,{error:'Not found'});
 const fn=m[req.method];if(!fn)return json(res,405,{error:'Method not allowed'});
 if(name==='session'&&req.method==='POST')return fn(req,res);
 const admin=await currentAdmin(req);if(!admin)return json(res,401,{error:'Please sign in.'});
 if(name!=='session'&&!can(admin.role,name+':'+(req.method==='GET'?'read':req.method==='DELETE'?'delete':'write')))return json(res,403,{error:'You do not have permission to do this.'});
 req.admin=admin;await fn(req,res)};
export default route({GET:h,POST:h,PATCH:h,DELETE:h},{strict:true});

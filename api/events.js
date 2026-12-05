import {db,STATE} from './_lib/db.js';import {route,json} from './_lib/http.js';
export default route({GET:async(req,res)=>{
 const {rows}=await db().query(`select id,title,category,description,agenda,starts_at,location,fee_pkr,deadline::text deadline,${STATE} as state from events where status<>'draft' order by starts_at`);
 json(res,200,{events:rows})}});

import {db} from './_lib/db.js';import {route,json} from './_lib/http.js';import {KEYS} from './_lib/admin/settings.js';
export default route({GET:async(req,res)=>{const {rows}=await db().query('select key,value from settings where key=any($1)',[KEYS]);
 json(res,200,{settings:Object.fromEntries(rows.map(r=>[r.key,r.value]))})}});

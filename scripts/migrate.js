import 'dotenv/config';import fs from 'node:fs';import pg from 'pg';
const c=new pg.Client({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==='off'?false:undefined});await c.connect();
for(const f of fs.readdirSync('db').filter(x=>x.endsWith('.sql')).sort()){await c.query(fs.readFileSync('db/'+f,'utf8'));console.log('ran',f)}
await c.end();

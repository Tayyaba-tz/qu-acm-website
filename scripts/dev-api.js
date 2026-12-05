// Runs the /api functions locally without the Vercel CLI. Use together with `npm run dev`.
import 'dotenv/config';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
http.createServer(async(req,res)=>{
 const u=new URL(req.url,'http://x'),name=u.pathname.replace(/^\/api\//,''),query=Object.fromEntries(u.searchParams);
 let file=path.resolve('api',name+'.js');
 if(!/^[a-z-]+(\/[a-z-]+)?$/.test(name)){res.statusCode=404;return res.end('Not found')}
 if(!fs.existsSync(file)){const [dir,rest]=name.split('/');const dyn=rest&&fs.readdirSync(path.resolve('api',dir)).find(f=>/^\[.+\]\.js$/.test(f));
  if(!dyn){res.statusCode=404;return res.end('Not found')}file=path.resolve('api',dir,dyn);query[dyn.slice(1,-4)]=rest}
 req.query=query;
 try{(await import(pathToFileURL(file))).default(req,res)}catch(e){console.error(e);res.statusCode=500;res.end('error')}
}).listen(3001,()=>console.log('API on http://localhost:3001'));

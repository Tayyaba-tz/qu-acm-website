// Usage: node scripts/seed-admin.js email [password] [super_admin|editor]
// If you leave out the password, a random one is created and printed once.
import 'dotenv/config';import crypto from 'node:crypto';import pg from 'pg';import {hashPassword} from '../api/_lib/auth.js';
const [email,pw0,role='super_admin']=process.argv.slice(2);
if(!email||!['super_admin','editor'].includes(role)||(pw0&&pw0.length<10)){console.log('Usage: node scripts/seed-admin.js email [password (10+ chars)] [super_admin|editor]');process.exit(1)}
const pw=pw0||crypto.randomBytes(9).toString('base64url');
const c=new pg.Client({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==='off'?false:undefined});await c.connect();
await c.query(`insert into admins(name,email,password_hash,role) values($1,$2,$3,$4) on conflict(lower(email)) do update set password_hash=excluded.password_hash,role=excluded.role,active=true`,[role==='editor'?'Demo Editor':'Demo Admin',email,hashPassword(pw),role]);
console.log(`Admin ready: ${email} (${role})\nPassword: ${pw}\nChange this password after the review.`);await c.end();

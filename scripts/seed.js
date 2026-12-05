import 'dotenv/config';import pg from 'pg';
const c=new pg.Client({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_SSL==='off'?false:undefined});await c.connect();
const {rows:[{n}]}=await c.query('select count(*)::int n from events');
if(n)console.log('Events already exist, skipping sample data.');else{
 const E=[['Sample: Intro to Linux Command Line','Workshop','A hands-on session on files, permissions and shell basics.',['Setup','Core commands','Mini challenge'],'2027-01-18 14:00+05','Lab 1 (placeholder)',0,'2027-01-16','published'],
 ['Sample: Web Dev Hackathon','Hackathon','Teams build a working web app in one day. Open to students of any university.',['Kickoff','Build time','Demos and judging'],'2027-02-06 09:00+05','Main Hall (placeholder)',500,'2027-02-01','published'],
 ['Sample: Cybersecurity Basics Seminar','Seminar','How common attacks work and how to protect your accounts.',['Talk','Q and A'],'2027-02-20 11:00+05','Seminar Room (placeholder)',0,'2027-02-18','published'],
 ['Sample: Competitive Programming Contest','Competition','Solve algorithm problems against the clock.',['Contest','Results'],'2026-11-10 10:00+05','Lab 2 (placeholder)',300,'2026-11-08','published'],
 ['Sample: AI Tech Talk','Tech Talk','A short talk on practical AI tools for students.',['Talk'],'2026-10-22 15:00+05','Online (placeholder)',0,'2026-10-20','cancelled']];
 for(const e of E)await c.query('insert into events(title,category,description,agenda,starts_at,location,fee_pkr,deadline,status) values($1,$2,$3,$4,$5,$6,$7,$8,$9)',e);console.log('Seeded sample events.')}
await c.end();

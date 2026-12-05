import pg from 'pg';
let pool;
export const db=()=>pool||(pool=new pg.Pool({connectionString:process.env.DATABASE_URL,max:3,ssl:process.env.DATABASE_SSL==='off'?false:undefined}));
// Event state is worked out from dates, so it never goes out of date.
export const STATE=`case when status='cancelled' then 'Cancelled' when starts_at<now() then 'Completed'
 when now()<((deadline+1)::timestamp at time zone 'Asia/Karachi') then 'Registration Open' else 'Upcoming' end`;

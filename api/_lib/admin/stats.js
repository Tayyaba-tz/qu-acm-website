import {db} from '../db.js';import {json} from '../http.js';
export const GET=async(req,res)=>json(res,200,(await db().query(`select
 (select count(*) from members where status='pending')::int pending_members,(select count(*) from event_registrations where payment_status='claimed')::int payments_to_check,
 (select count(*) from contact_messages where not is_read)::int unread_messages,(select count(*) from events where status<>'draft')::int events,
 (select count(*) from event_registrations)::int registrations,(select count(*) from members)::int members`)).rows[0]);

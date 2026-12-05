create table if not exists events(
 id serial primary key,title text not null,category text not null,description text not null,agenda text[] not null default '{}',
 starts_at timestamptz not null,location text not null,fee_pkr int not null default 0 check(fee_pkr>=0),deadline date not null,
 status text not null default 'published' check(status in ('draft','published','cancelled')),created_at timestamptz not null default now());
create table if not exists event_registrations(
 id serial primary key,event_id int not null references events(id) on delete cascade,name text not null,email text not null,phone text not null,university text not null,
 paid_claimed boolean not null default false,payment_ref text,
 payment_status text not null default 'not_required' check(payment_status in ('not_required','claimed','verified','rejected')),created_at timestamptz not null default now());
create unique index if not exists reg_unique on event_registrations(event_id,lower(email));
create table if not exists members(
 id serial primary key,name text not null,email text not null,phone text not null,student_id text not null,department text not null,semester text not null,interest text not null,statement text not null,
 status text not null default 'pending' check(status in ('pending','approved','rejected')),created_at timestamptz not null default now());
create unique index if not exists member_email on members(lower(email));
create unique index if not exists member_sid on members(lower(student_id));
create table if not exists contact_messages(
 id serial primary key,name text not null,email text not null,subject text not null,message text not null,is_read boolean not null default false,created_at timestamptz not null default now());
create table if not exists rate_limits(key text not null,at timestamptz not null default now());
create index if not exists rate_key on rate_limits(key,at);

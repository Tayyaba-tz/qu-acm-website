create table if not exists admins(id serial primary key,name text not null,email text not null,password_hash text not null,
 role text not null check(role in ('super_admin','editor')),active boolean not null default true,created_at timestamptz not null default now());
create unique index if not exists admin_email on admins(lower(email));
create table if not exists settings(key text primary key,value text not null default '');

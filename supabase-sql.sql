create table users(username text primary key,name text not null,role text not null default 'USER' check(role in('DEV','USER')),avatar text,device text,created_at timestamptz default now());
create table messages(id bigserial primary key,username text,name text,role text,text text default '',image text,created_at timestamptz default now());
create table inbox(id bigserial primary key,to_user text not null,text text,created_at timestamptz default now());
create table tickets(id bigserial primary key,username text,name text,kind text,text text,created_at timestamptz default now());
create table settings(key text primary key,value text);
alter table users enable row level security;alter table messages enable row level security;alter table inbox enable row level security;alter table tickets enable row level security;alter table settings enable row level security;
create policy "open" on users for all using(true) with check(true);create policy "open" on messages for all using(true) with check(true);
create policy "open" on inbox for all using(true) with check(true);create policy "open" on tickets for all using(true) with check(true);create policy "open" on settings for all using(true) with check(true);
alter publication supabase_realtime add table messages;
insert into storage.buckets(id,name,public) values('media','media',true) on conflict do nothing;
create policy "media open" on storage.objects for all using(bucket_id='media') with check(bucket_id='media');
-- JADIKAN DIRIMU DEV (setelah login pertama kali):
-- update users set role='DEV' where username='USERNAME_KAMU';

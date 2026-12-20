-- AM PREM: aman dijalankan berulang kali (tidak menghapus data lama)

create table if not exists users(username text primary key);
alter table users add column if not exists name text,
  add column if not exists role text default 'USER',
  add column if not exists avatar text,
  add column if not exists device text,
  add column if not exists created_at timestamptz default now();

create table if not exists messages(id bigserial primary key);
alter table messages add column if not exists username text,
  add column if not exists name text,
  add column if not exists role text,
  add column if not exists text text default '',
  add column if not exists image text,
  add column if not exists created_at timestamptz default now();

create table if not exists inbox(id bigserial primary key);
alter table inbox add column if not exists to_user text,
  add column if not exists text text,
  add column if not exists created_at timestamptz default now();

create table if not exists tickets(id bigserial primary key);
alter table tickets add column if not exists username text,
  add column if not exists name text,
  add column if not exists kind text,
  add column if not exists text text,
  add column if not exists created_at timestamptz default now();

create table if not exists settings(key text primary key);
alter table settings add column if not exists value text;

alter table users enable row level security;
alter table messages enable row level security;
alter table inbox enable row level security;
alter table tickets enable row level security;
alter table settings enable row level security;

drop policy if exists "open" on users;    create policy "open" on users    for all using(true) with check(true);
drop policy if exists "open" on messages; create policy "open" on messages for all using(true) with check(true);
drop policy if exists "open" on inbox;    create policy "open" on inbox    for all using(true) with check(true);
drop policy if exists "open" on tickets;  create policy "open" on tickets  for all using(true) with check(true);
drop policy if exists "open" on settings; create policy "open" on settings for all using(true) with check(true);

do $$ begin
  alter publication supabase_realtime add table messages;
exception when duplicate_object then null;
end $$;

insert into storage.buckets(id,name,public) values('media','media',true) on conflict do nothing;
drop policy if exists "media open" on storage.objects;
create policy "media open" on storage.objects for all using(bucket_id='media') with check(bucket_id='media');

-- Setelah login pertama kali, jadikan dirimu DEV:
-- update users set role='DEV' where username='USERNAME_KAMU';

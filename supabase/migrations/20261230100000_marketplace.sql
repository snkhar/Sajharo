-- Sajharo: workers list themselves, customers post jobs, and both deal directly.
-- Everyone can read listings and open jobs. People can only change their own rows.

create table public.workers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 60),
  trade text not null check (trade in (
    'plumbing', 'electrical', 'masonry', 'painting', 'cleaning',
    'carpentry', 'general_labour', 'appliance', 'ac', 'shifting'
  )),
  city text not null check (city in ('Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara')),
  area text not null check (char_length(btrim(area)) between 1 and 60),
  years smallint check (years between 0 and 70),
  daily_rate integer not null check (daily_rate between 1 and 9999999),
  available boolean not null default true,
  about text not null default '' check (char_length(about) <= 300),
  -- Photos live in the owner's own folder of the worker-photos bucket.
  photo_path text check (photo_path like owner_id::text || '/%'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index workers_search on public.workers (city, trade, updated_at desc);

-- Phone numbers sit apart from listings so nobody can download them all in one request.
create table public.worker_phones (
  worker_id uuid primary key references public.workers (id) on delete cascade,
  phone text not null check (phone ~ '^9[0-9]{9}$')
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 4 and 80),
  people smallint not null check (people between 1 and 50),
  city text not null check (city in ('Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara')),
  area text not null check (char_length(btrim(area)) between 1 and 60),
  work_date date not null,
  start_time time,
  daily_pay integer not null check (daily_pay between 1 and 9999999),
  closed boolean not null default false,
  created_at timestamptz not null default now()
);

create index jobs_open on public.jobs (work_date) where not closed;
create index jobs_owner on public.jobs (owner_id);

create table public.job_requests (
  job_id uuid not null references public.jobs (id) on delete cascade,
  worker_id uuid not null references public.workers (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (job_id, worker_id)
);

create index job_requests_worker on public.job_requests (worker_id);

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger workers_touch before update on public.workers
for each row execute function public.touch_updated_at();

-- Access ---------------------------------------------------------------------

alter table public.workers enable row level security;
alter table public.worker_phones enable row level security;
alter table public.jobs enable row level security;
alter table public.job_requests enable row level security;

revoke all on public.workers, public.worker_phones, public.jobs, public.job_requests from anon, authenticated;
grant select on public.workers, public.jobs to anon, authenticated;
grant insert, update, delete on public.workers to authenticated;
grant select, insert, update on public.worker_phones to authenticated;
grant insert, delete on public.jobs to authenticated;
grant update (closed) on public.jobs to authenticated;
grant select, insert, delete on public.job_requests to authenticated;

create policy "Anyone can see listings" on public.workers
  for select to anon, authenticated using (true);
create policy "People add their own listing" on public.workers
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "People change their own listing" on public.workers
  for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "People remove their own listing" on public.workers
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "People manage their own number" on public.worker_phones
  for all to authenticated
  using (exists (select 1 from public.workers w where w.id = worker_id and w.owner_id = (select auth.uid())))
  with check (exists (select 1 from public.workers w where w.id = worker_id and w.owner_id = (select auth.uid())));

create policy "Anyone can see open jobs" on public.jobs
  for select to anon, authenticated using (not closed or owner_id = (select auth.uid()));
create policy "People post their own jobs" on public.jobs
  for insert to authenticated with check (
    owner_id = (select auth.uid())
    and work_date >= (now() at time zone 'Asia/Kathmandu')::date
  );
create policy "People close their own jobs" on public.jobs
  for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "People remove their own jobs" on public.jobs
  for delete to authenticated using (owner_id = (select auth.uid()));

create policy "Workers and job owners see requests" on public.job_requests
  for select to authenticated using (
    exists (select 1 from public.workers w where w.id = worker_id and w.owner_id = (select auth.uid()))
    or exists (select 1 from public.jobs j where j.id = job_id and j.owner_id = (select auth.uid()))
  );
create policy "Workers ask for open jobs" on public.job_requests
  for insert to authenticated with check (
    exists (select 1 from public.workers w where w.id = worker_id and w.owner_id = (select auth.uid()))
    and exists (select 1 from public.jobs j where j.id = job_id and not j.closed and j.owner_id <> (select auth.uid()))
  );
create policy "Workers take back a request" on public.job_requests
  for delete to authenticated using (
    exists (select 1 from public.workers w where w.id = worker_id and w.owner_id = (select auth.uid()))
  );

-- Functions ------------------------------------------------------------------

-- Gives out one worker's number at a time. Customers do not need an account to call.
create function public.worker_phone(worker uuid) returns text
language sql stable security definer set search_path = '' as $$
  select p.phone from public.worker_phones p where p.worker_id = worker;
$$;

-- Saves a listing and its number together, so neither exists without the other.
create function public.save_listing(
  name text, phone text, trade text, city text, area text,
  years integer, daily_rate integer, about text, photo_path text
) returns uuid
language plpgsql security invoker set search_path = '' as $$
#variable_conflict use_column
declare
  listing_id uuid;
begin
  insert into public.workers as w (name, trade, city, area, years, daily_rate, about, photo_path)
  values (
    btrim(save_listing.name), save_listing.trade, save_listing.city, btrim(save_listing.area),
    save_listing.years, save_listing.daily_rate, btrim(save_listing.about), save_listing.photo_path
  )
  on conflict (owner_id) do update set
    name = excluded.name, trade = excluded.trade, city = excluded.city, area = excluded.area,
    years = excluded.years, daily_rate = excluded.daily_rate, about = excluded.about, photo_path = excluded.photo_path
  returning w.id into listing_id;

  insert into public.worker_phones (worker_id, phone)
  values (listing_id, save_listing.phone)
  on conflict (worker_id) do update set phone = excluded.phone;

  return listing_id;
end;
$$;

revoke execute on function public.touch_updated_at() from public, anon, authenticated;
revoke execute on function public.worker_phone(uuid) from public;
revoke execute on function public.save_listing(text, text, text, text, text, integer, integer, text, text) from public, anon;
grant execute on function public.worker_phone(uuid) to anon, authenticated;
grant execute on function public.save_listing(text, text, text, text, text, integer, integer, text, text) to authenticated;

-- Photos ---------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('worker-photos', 'worker-photos', true, 2097152, array['image/jpeg']);

create policy "People see their own photo files" on storage.objects
  for select to authenticated
  using (bucket_id = 'worker-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "People add photos to their own folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'worker-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "People remove their own photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'worker-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

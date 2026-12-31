-- Admin panel: admins check listings and jobs, answer reports, and edit the home page slider.

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
-- Nobody reads or writes this table directly. The functions below do.
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins a where a.user_id = (select auth.uid()));
$$;

-- Hidden and checked listings ------------------------------------------------

alter table public.workers
  add column hidden boolean not null default false,
  add column verified boolean not null default false;
alter table public.jobs add column hidden boolean not null default false;

-- Owners write only their own details, so they cannot unhide or verify themselves.
revoke insert, update on public.workers from authenticated;
grant insert (name, trade, city, area, years, daily_rate, available, about, photo_path) on public.workers to authenticated;
grant update (name, trade, city, area, years, daily_rate, available, about, photo_path) on public.workers to authenticated;
revoke insert on public.jobs from authenticated;
grant insert (title, people, city, area, work_date, start_time, daily_pay) on public.jobs to authenticated;

-- A check covers one name, trade and number. Changing any of them ends it.
create function public.end_check_on_new_details() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.name <> old.name or new.trade <> old.trade then
    new.verified := false;
  end if;
  return new;
end;
$$;
create trigger workers_end_check before update on public.workers
for each row execute function public.end_check_on_new_details();

create function public.end_check_on_new_phone() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.phone <> old.phone then
    update public.workers set verified = false where id = new.worker_id and verified;
  end if;
  return null;
end;
$$;
create trigger worker_phones_end_check after update on public.worker_phones
for each row execute function public.end_check_on_new_phone();

drop policy "Anyone can see listings" on public.workers;
create policy "Anyone can see listings that are not hidden" on public.workers
  for select to anon, authenticated
  using (not hidden or owner_id = (select auth.uid()) or (select public.is_admin()));
create policy "Admins remove listings" on public.workers
  for delete to authenticated using ((select public.is_admin()));

drop policy "Anyone can see open jobs" on public.jobs;
create policy "Anyone can see open jobs that are not hidden" on public.jobs
  for select to anon, authenticated
  using ((not closed and not hidden) or owner_id = (select auth.uid()) or (select public.is_admin()));
create policy "Admins remove jobs" on public.jobs
  for delete to authenticated using ((select public.is_admin()));

drop policy "Workers ask for open jobs" on public.job_requests;
create policy "Workers ask for open jobs" on public.job_requests
  for insert to authenticated with check (
    exists (select 1 from public.workers w where w.id = worker_id and w.owner_id = (select auth.uid()) and not w.hidden)
    and exists (
      select 1 from public.jobs j
      where j.id = job_id and not j.closed and not j.hidden and j.owner_id <> (select auth.uid())
    )
  );

-- A hidden listing keeps its number private too.
create or replace function public.worker_phone(worker uuid) returns text
language sql stable security definer set search_path = '' as $$
  select p.phone
  from public.worker_phones p
  join public.workers w on w.id = p.worker_id
  where p.worker_id = worker
    and (not w.hidden or w.owner_id = (select auth.uid()) or public.is_admin());
$$;

-- Reports --------------------------------------------------------------------

create table public.worker_reports (
  id uuid primary key default gen_random_uuid(),
  worker_id uuid not null references public.workers (id) on delete cascade,
  reason text not null check (reason in ('fake', 'wrong_number', 'bad_behaviour', 'other')),
  note text not null default '' check (char_length(note) <= 300),
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
create index worker_reports_open on public.worker_reports (worker_id) where not resolved;

alter table public.worker_reports enable row level security;
revoke all on public.worker_reports from anon, authenticated;
grant select, update (resolved) on public.worker_reports to authenticated;
create policy "Admins see reports" on public.worker_reports
  for select to authenticated using ((select public.is_admin()));
create policy "Admins close reports" on public.worker_reports
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Customers call without an account, so they can report without one too. Past ten
-- open reports on one listing, more would tell an admin nothing new and are dropped.
create function public.report_worker(worker uuid, reason text, note text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.worker_reports r where r.worker_id = worker and not r.resolved) < 10 then
    insert into public.worker_reports (worker_id, reason, note)
    values (worker, report_worker.reason, btrim(report_worker.note));
  end if;
end;
$$;

-- Home page slider -----------------------------------------------------------

create table public.slides (
  id uuid primary key default gen_random_uuid(),
  position integer not null default 0,
  visible boolean not null default true,
  -- A file in the slide-photos bucket, or a photo that ships with the website when it starts with a slash.
  photo_path text not null check (char_length(photo_path) between 1 and 200),
  heading text not null check (char_length(btrim(heading)) between 2 and 60),
  highlight text not null default '' check (char_length(highlight) <= 60),
  body text not null default '' check (char_length(body) <= 200),
  button_label text not null check (char_length(btrim(button_label)) between 2 and 30),
  button_href text not null check (button_href in ('/workers', '/jobs', '/post-a-job', '/list-yourself'))
);

alter table public.slides enable row level security;
revoke all on public.slides from anon, authenticated;
grant select on public.slides to anon, authenticated;
grant insert, update, delete on public.slides to authenticated;
create policy "Anyone can see visible slides" on public.slides
  for select to anon, authenticated using (visible or (select public.is_admin()));
create policy "Admins edit slides" on public.slides
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

insert into public.slides (position, photo_path, heading, highlight, body, button_label, button_href) values
  (0, '/slides/find.jpg', 'Find a worker near you.', 'Call them directly.', 'Plumbers, masons, painters and helpers in your city, with their own daily rate and phone number.', 'Find workers', '/workers'),
  (1, '/slides/post.jpg', 'Need more hands?', 'Post the job.', 'Say how many people you need, the day and the pay. You see who wants the work, and you choose.', 'Post a job', '/post-a-job'),
  (2, '/slides/list.jpg', 'Looking for work?', 'Set your own rate.', 'Put up your name, trade and phone number for free. Customers call you, and all the pay is yours.', 'List yourself free', '/list-yourself');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('slide-photos', 'slide-photos', true, 4194304, array['image/jpeg']);
create policy "Admins manage slide photos" on storage.objects
  for all to authenticated
  using (bucket_id = 'slide-photos' and (select public.is_admin()))
  with check (bucket_id = 'slide-photos' and (select public.is_admin()));
create policy "Admins remove worker photos" on storage.objects
  for delete to authenticated using (bucket_id = 'worker-photos' and (select public.is_admin()));
create policy "Admins see worker photo files" on storage.objects
  for select to authenticated using (bucket_id = 'worker-photos' and (select public.is_admin()));

-- Admin actions --------------------------------------------------------------

create function public.require_admin() returns void
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can do this' using errcode = '42501';
  end if;
end;
$$;

create function public.admin_set_worker(worker uuid, hidden boolean, verified boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform public.require_admin();
  update public.workers w set hidden = admin_set_worker.hidden, verified = admin_set_worker.verified where w.id = worker;
end;
$$;

create function public.admin_set_job_hidden(job uuid, hidden boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform public.require_admin();
  update public.jobs j set hidden = admin_set_job_hidden.hidden where j.id = job;
end;
$$;

create function public.admin_overview() returns json
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.require_admin();
  return json_build_object(
    'accounts', (select count(*) from auth.users),
    'workers', (select count(*) from public.workers),
    'newWorkers', (select count(*) from public.workers where created_at > now() - interval '7 days'),
    'freeWorkers', (select count(*) from public.workers where available and not hidden),
    'hiddenWorkers', (select count(*) from public.workers where hidden),
    'openJobs', (
      select count(*) from public.jobs
      where not closed and not hidden and work_date >= (now() at time zone 'Asia/Kathmandu')::date
    ),
    'jobRequests', (select count(*) from public.job_requests),
    'openReports', (select count(*) from public.worker_reports where not resolved)
  );
end;
$$;

create function public.admin_list() returns table (id uuid, email text)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.require_admin();
  return query select u.id, u.email::text from public.admins a join auth.users u on u.id = a.user_id order by a.created_at;
end;
$$;

-- Returns false when nobody has signed in with that email yet.
create function public.admin_add(email text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  person uuid;
begin
  perform public.require_admin();
  select u.id into person from auth.users u
  where lower(u.email) = lower(btrim(admin_add.email)) and u.email_confirmed_at is not null;
  if person is null then
    return false;
  end if;
  insert into public.admins (user_id) values (person) on conflict do nothing;
  return true;
end;
$$;

create function public.admin_remove(person uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform public.require_admin();
  if person = (select auth.uid()) then
    raise exception 'You cannot remove yourself';
  end if;
  delete from public.admins where user_id = person;
end;
$$;

revoke execute on function
  public.is_admin(), public.end_check_on_new_details(), public.end_check_on_new_phone(),
  public.report_worker(uuid, text, text), public.require_admin(),
  public.admin_set_worker(uuid, boolean, boolean), public.admin_set_job_hidden(uuid, boolean),
  public.admin_overview(), public.admin_list(), public.admin_add(text), public.admin_remove(uuid)
from public, anon, authenticated;
grant execute on function public.is_admin(), public.report_worker(uuid, text, text) to anon, authenticated;
grant execute on function
  public.admin_set_worker(uuid, boolean, boolean), public.admin_set_job_hidden(uuid, boolean),
  public.admin_overview(), public.admin_list(), public.admin_add(text), public.admin_remove(uuid)
to authenticated;

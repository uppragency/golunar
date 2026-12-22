-- Programări proprii (înlocuiesc Cal.com): discuții gratuite pe Google Meet, memento-uri și follow-up pe email.

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  service text not null default 'google-ads' check (service in ('google-ads','website')),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  name text not null check (char_length(name) between 2 and 120),
  email citext not null check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 40),
  company text check (char_length(company) <= 160),
  website text check (char_length(website) <= 300),
  goal text check (char_length(goal) <= 200),
  budget text check (char_length(budget) <= 80),
  notes text check (char_length(notes) <= 2000),
  marketing boolean not null default false,
  status text not null default 'booked' check (status in ('booked','done','no_show','cancelled')),
  followup_stopped_at timestamptz,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);
-- un singur loc pe oră: două programări active nu pot începe în același moment
create unique index if not exists bookings_slot_uniq on public.bookings (starts_at) where status <> 'cancelled';
create index if not exists bookings_email_idx on public.bookings (email);
alter table public.bookings enable row level security;
drop policy if exists bookings_admin on public.bookings;
create policy bookings_admin on public.bookings for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create table if not exists public.booking_emails (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  kind text not null check (kind in ('confirm','r24h','r2h','r10m','post','n1','n2','n3','n4')),
  send_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','claimed','scheduled','sent','skipped','cancelled','failed')),
  resend_id text,
  updated_at timestamptz not null default now(),
  unique (booking_id, kind)
);
create index if not exists booking_emails_due_idx on public.booking_emails (send_at) where status = 'pending';
alter table public.booking_emails enable row level security;
drop policy if exists booking_emails_admin on public.booking_emails;
create policy booking_emails_admin on public.booking_emails for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- Ore ocupate (fără date personale), pentru afișarea sloturilor libere.
create or replace function public.booking_busy(p_from timestamptz, p_to timestamptz)
returns setof timestamptz language sql stable security definer set search_path = '' as $$
  select starts_at from public.bookings
  where status <> 'cancelled' and starts_at >= p_from and starts_at < p_to and p_to - p_from <= interval '45 days';
$$;
revoke all on function public.booking_busy(timestamptz, timestamptz) from public;
grant execute on function public.booking_busy(timestamptz, timestamptz) to anon, authenticated;

-- Creează lead-ul, programarea și coada de emailuri. Apelat doar din API (secret din Vault).
create or replace function public.booking_create(p_secret text, p jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare lid uuid; bid uuid; s timestamptz := (p->>'starts_at')::timestamptz; e timestamptz := (p->>'ends_at')::timestamptz;
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  if s < now() then raise exception 'slot in past'; end if;
  if exists (select 1 from public.bookings where status <> 'cancelled' and starts_at = s) then
    return jsonb_build_object('error', 'taken');
  end if;
  lid := public.submit_lead(p->>'name', p->>'email', coalesce(p->>'phone', ''), coalesce(p->>'company', ''),
    concat_ws(E'\n', 'Programare ' || to_char(s at time zone 'Europe/Bucharest', 'DD.MM.YYYY HH24:MI'), nullif(p->>'goal', ''), nullif(p->>'budget', ''), nullif(p->>'website', ''), nullif(p->>'notes', '')),
    '', 'programare-' || coalesce(p->>'service', 'google-ads'), coalesce(p->>'ref', ''), coalesce(p->'meta', '{}'::jsonb));
  begin
    insert into public.bookings(lead_id, service, starts_at, ends_at, name, email, phone, company, website, goal, budget, notes, marketing)
    values (lid, coalesce(p->>'service', 'google-ads'), s, e, left(trim(p->>'name'), 120), left(trim(p->>'email'), 200),
            nullif(left(p->>'phone', 40), ''), nullif(left(p->>'company', 160), ''), nullif(left(p->>'website', 300), ''),
            nullif(left(p->>'goal', 200), ''), nullif(left(p->>'budget', 80), ''), nullif(left(p->>'notes', 2000), ''),
            coalesce((p->>'marketing')::boolean, false))
    returning id into bid;
  exception when unique_violation then
    return jsonb_build_object('error', 'taken');
  end;
  insert into public.booking_emails(booking_id, kind, send_at)
  select bid, k, t from (values
    ('confirm', now()),
    ('r24h', s - interval '24 hours'),
    ('r2h',  s - interval '2 hours'),
    ('r10m', s - interval '10 minutes'),
    ('post', e + interval '30 minutes'),
    ('n1',   e + interval '7 days'),
    ('n2',   e + interval '14 days'),
    ('n3',   e + interval '21 days'),
    ('n4',   e + interval '28 days')
  ) v(k, t)
  -- memento-urile care ar fi trebuit să plece deja (programare apropiată) nu se mai trimit
  where k in ('confirm','post','n1','n2','n3','n4') or t > now() + interval '1 minute';
  return jsonb_build_object('id', bid, 'lead_id', lid);
end $$;
revoke all on function public.booking_create(text, jsonb) from public;
grant execute on function public.booking_create(text, jsonb) to anon, authenticated;

-- Emailuri de pus în Resend: cele care trebuie să plece în următoarele N minute (memento-urile se programează imediat, follow-up-ul la scadență).
-- Follow-up-ul (post, n1..n4) se oprește dacă programarea e anulată, lead-ul a devenit client, s-a dezabonat sau l-am oprit din admin.
create or replace function public.booking_due(p_secret text, p_horizon_minutes int default 20, p_only uuid default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare out jsonb;
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  update public.booking_emails be set status = 'skipped', updated_at = now()
  from public.bookings b left join public.leads l on l.id = b.lead_id
  where be.booking_id = b.id and be.status = 'pending'
    and (b.status = 'cancelled'
      or (be.kind in ('post','n1','n2','n3','n4') and (b.followup_stopped_at is not null or l.status = 'won'
          or exists (select 1 from public.email_optout o where o.email = b.email)))
      or (be.kind in ('n1','n2','n3','n4') and b.status = 'no_show'));

  with due as (
    select be.id from public.booking_emails be
    where be.status = 'pending'
      and (p_only is null or be.booking_id = p_only)
      and (
        (be.kind in ('confirm','r24h','r2h','r10m') and be.send_at < now() + interval '29 days')
        or be.send_at < now() + make_interval(mins => p_horizon_minutes)
      )
    for update skip locked
  ), upd as (
    update public.booking_emails be set status = 'claimed', updated_at = now()
    from due where be.id = due.id
    returning be.id, be.kind, be.send_at, be.booking_id
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', u.id, 'kind', u.kind, 'send_at', u.send_at, 'booking_id', b.id, 'service', b.service,
    'starts_at', b.starts_at, 'ends_at', b.ends_at, 'name', b.name, 'email', b.email, 'phone', b.phone,
    'company', b.company, 'website', b.website, 'goal', b.goal, 'budget', b.budget, 'notes', b.notes
  ) order by u.send_at), '[]'::jsonb) into out
  from upd u join public.bookings b on b.id = u.booking_id;
  return out;
end $$;
revoke all on function public.booking_due(text, int, uuid) from public;
grant execute on function public.booking_due(text, int, uuid) to anon, authenticated;

create or replace function public.booking_mark(p_secret text, p_id uuid, p_status text, p_resend_id text default null)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  update public.booking_emails set status = p_status, resend_id = coalesce(p_resend_id, resend_id), updated_at = now() where id = p_id;
end $$;
revoke all on function public.booking_mark(text, uuid, text, text) from public;
grant execute on function public.booking_mark(text, uuid, text, text) to anon, authenticated;

-- Pentru anulare din admin: emailurile deja programate în Resend, de anulat acolo.
create or replace function public.booking_scheduled_ids(p_secret text, p_booking uuid, p_followup_only boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare out jsonb;
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'resend_id', resend_id)), '[]'::jsonb) into out
  from public.booking_emails
  where booking_id = p_booking and status = 'scheduled' and resend_id is not null and send_at > now()
    and (not p_followup_only or kind in ('post','n1','n2','n3','n4'));
  return out;
end $$;
revoke all on function public.booking_scheduled_ids(text, uuid, boolean) from public;
grant execute on function public.booking_scheduled_ids(text, uuid, boolean) to anon, authenticated;

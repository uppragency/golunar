-- Măsurare fără cookie-uri: vizualizări de pagină și pașii din auditul gratuit.
create table if not exists public.site_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (name in ('page_view','audit_start','audit_submit')),
  path text not null default '',
  sid text not null default '',
  s text not null default '',
  m text not null default '',
  c text not null default '',
  landing text not null default '',
  device text not null default ''
);
create index if not exists site_events_created_idx on public.site_events (created_at desc);
create index if not exists site_events_c_idx on public.site_events (c, name);
alter table public.site_events enable row level security;
revoke all on public.site_events from anon, authenticated;
grant select on public.site_events to authenticated;
create policy site_events_admin_read on public.site_events for select to authenticated using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

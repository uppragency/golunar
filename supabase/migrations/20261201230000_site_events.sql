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

create or replace function public.log_site_event(p_name text, p_path text, p_sid text, p_s text, p_m text, p_c text, p_landing text, p_device text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_name not in ('page_view','audit_start','audit_submit') then return; end if;
  insert into public.site_events(name, path, sid, s, m, c, landing, device)
  values (p_name, left(coalesce(p_path,''),120), left(coalesce(p_sid,''),16), left(coalesce(p_s,''),60), left(coalesce(p_m,''),40), left(coalesce(p_c,''),80), left(coalesce(p_landing,''),80), case when p_device = 'mobile' then 'mobile' else 'desktop' end);
end $$;
revoke all on function public.log_site_event(text,text,text,text,text,text,text,text) from public;
grant execute on function public.log_site_event(text,text,text,text,text,text,text,text) to anon, authenticated;

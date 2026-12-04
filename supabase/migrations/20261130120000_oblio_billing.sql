-- Facturare Oblio: proformă înainte de scadență, factură fiscală la încasare.
-- Toate scrierile trec prin funcții protejate cu CRON_SECRET; o rată are cel mult o proformă și o factură.

alter table public.invoices rename column smartbill_series to series;
alter table public.invoices rename column smartbill_number to number;
alter table public.invoices rename constraint invoices_smartbill_series_smartbill_number_key to invoices_series_number_key;
alter table public.invoices alter column series drop not null;
alter table public.invoices alter column number drop not null;
alter table public.invoices
  add column if not exists link text,
  add column if not exists status text not null default 'issued' check (status in ('issuing','issued','error','canceled')),
  add column if not exists error text,
  add column if not exists attempts int not null default 0,
  add column if not exists emailed_at timestamptz,
  add column if not exists updated_at timestamptz not null default now();
create unique index if not exists invoices_installment_once on public.invoices(installment_id) where installment_id is not null;

-- tabelul vechi (nefolosit, gol) se reface cu structura nouă
drop table if exists public.proformas cascade;
create table public.proformas (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  installment_id uuid not null unique references public.installments(id) on delete cascade,
  series text,
  number text,
  link text,
  status text not null default 'issuing' check (status in ('issuing','issued','invoiced','canceled','error')),
  error text,
  attempts int not null default 0,
  total numeric(12,2),
  currency public.currency_code,
  due_date date,
  emailed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (series, number)
);
create index if not exists proformas_company on public.proformas(company_id);
alter table public.proformas enable row level security;
create policy proformas_admin on public.proformas for all using ((select public.is_admin())) with check ((select public.is_admin()));
create policy proformas_read on public.proformas for select using ((select public.is_admin()) or public.is_member(company_id));

alter table public.invoices add column if not exists proforma_id uuid references public.proformas(id) on delete set null;

-- Context complet pentru o rată: rata, firma, abonamentul, proforma și factura existente.
create or replace function public.billing_context(p_secret text, p_installment uuid)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare r jsonb;
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  select jsonb_build_object(
    'installment', to_jsonb(i),
    'company', to_jsonb(c),
    'subscription', jsonb_build_object('id', s.id, 'status', s.status, 'plan', s.plan, 'billing_cycle', s.billing_cycle, 'payment_mode', s.payment_mode),
    'proforma', (select to_jsonb(p) from public.proformas p where p.installment_id = i.id),
    'invoice', (select to_jsonb(v) from public.invoices v where v.installment_id = i.id)
  ) into r
  from public.installments i
  join public.companies c on c.id = i.company_id
  join public.subscriptions s on s.id = i.subscription_id
  where i.id = p_installment;
  return r;
end $$;

-- Rezervă emiterea unui document pentru o rată. Doar un singur apel câștigă; reîncearcă doar erorile sau blocajele mai vechi de 10 minute.
create or replace function public.billing_claim(p_secret text, p_kind text, p_installment uuid)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare i public.installments; claimed boolean := false;
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  select * into i from public.installments where id = p_installment;
  if i.id is null then return jsonb_build_object('claimed', false, 'reason', 'missing'); end if;
  if p_kind = 'proforma' then
    insert into public.proformas as p (company_id, installment_id, status, attempts, total, currency, due_date)
    values (i.company_id, i.id, 'issuing', 1, i.amount_net, i.currency, i.due_date)
    on conflict (installment_id) do update set status = 'issuing', attempts = p.attempts + 1, error = null, updated_at = now(),
      total = excluded.total, currency = excluded.currency, due_date = excluded.due_date
      where p.status = 'error' or (p.status = 'issuing' and p.updated_at < now() - interval '10 minutes')
    returning true into claimed;
  elsif p_kind = 'invoice' then
    if i.status <> 'paid' then return jsonb_build_object('claimed', false, 'reason', 'unpaid'); end if;
    insert into public.invoices as v (company_id, installment_id, status, attempts, issued_at, total, currency)
    values (i.company_id, i.id, 'issuing', 1, (now() at time zone 'Europe/Bucharest')::date, i.amount_net, i.currency)
    on conflict (installment_id) where installment_id is not null do update set status = 'issuing', attempts = v.attempts + 1, error = null, updated_at = now()
      where v.status = 'error' or (v.status = 'issuing' and v.updated_at < now() - interval '10 minutes')
    returning true into claimed;
  else
    raise exception 'bad kind';
  end if;
  return jsonb_build_object('claimed', coalesce(claimed, false));
end $$;

-- Salvează rezultatul emiterii (reușită sau eroare).
create or replace function public.billing_finish(p_secret text, p_kind text, p_installment uuid, p_ok boolean,
  p_series text default null, p_number text default null, p_link text default null, p_error text default null,
  p_payment_label text default null, p_period text default null, p_spv text default null)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare pid uuid; row_id uuid;
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  if p_kind = 'proforma' then
    update public.proformas set status = case when p_ok then 'issued' else 'error' end,
      series = coalesce(p_series, series), number = coalesce(p_number, number), link = coalesce(p_link, link),
      error = case when p_ok then null else left(p_error, 500) end, updated_at = now()
    where installment_id = p_installment returning id into row_id;
  else
    select id into pid from public.proformas where installment_id = p_installment;
    update public.invoices set status = case when p_ok then 'issued' else 'error' end,
      series = coalesce(p_series, series), number = coalesce(p_number, number), link = coalesce(p_link, link),
      error = case when p_ok then null else left(p_error, 500) end, proforma_id = coalesce(pid, proforma_id),
      payment_label = coalesce(p_payment_label, payment_label), period_label = coalesce(p_period, period_label),
      spv_status = coalesce(p_spv, spv_status), updated_at = now()
    where installment_id = p_installment returning id into row_id;
    if p_ok and pid is not null then update public.proformas set status = 'invoiced', updated_at = now() where id = pid; end if;
  end if;
  return jsonb_build_object('id', row_id);
end $$;

create or replace function public.billing_mark(p_secret text, p_kind text, p_id uuid, p_field text, p_value text default null)
returns void language plpgsql security definer set search_path to '' as $$
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  if p_kind = 'proforma' and p_field = 'emailed' then update public.proformas set emailed_at = now() where id = p_id;
  elsif p_kind = 'proforma' and p_field = 'canceled' then update public.proformas set status = 'canceled', updated_at = now() where id = p_id;
  elsif p_kind = 'invoice' and p_field = 'emailed' then update public.invoices set emailed_at = now() where id = p_id;
  elsif p_kind = 'invoice' and p_field = 'spv' then update public.invoices set spv_status = p_value, updated_at = now() where id = p_id;
  else raise exception 'bad field'; end if;
end $$;

-- Ce are de făcut cronul azi.
create or replace function public.billing_queue(p_secret text, p_days int default 5)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare today date := (now() at time zone 'Europe/Bucharest')::date;
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  return jsonb_build_object(
    -- rate care au nevoie de proformă (sau de reîncercare)
    'proformas', coalesce((select jsonb_agg(i.id order by i.due_date) from public.installments i
      join public.subscriptions s on s.id = i.subscription_id
      join public.companies c on c.id = i.company_id
      left join public.proformas p on p.installment_id = i.id
      where i.status in ('scheduled','overdue','failed') and i.amount_net > 0 and not c.is_demo
        and s.payment_mode = 'bank_transfer' and s.status in ('incomplete','active','past_due')
        and i.due_date <= today + p_days
        and (p.id is null or (p.status = 'error' and p.attempts < 6) or (p.status = 'issuing' and p.updated_at < now() - interval '10 minutes'))), '[]'::jsonb),
    -- proforme emise care nu au plecat încă pe email
    'proforma_emails', coalesce((select jsonb_agg(p.id) from public.proformas p
      join public.installments i on i.id = p.installment_id
      where p.status = 'issued' and p.emailed_at is null and i.status <> 'paid'), '[]'::jsonb),
    -- rate plătite fără factură (sau cu eroare)
    'invoices', coalesce((select jsonb_agg(i.id order by i.paid_at) from public.installments i
      join public.companies c on c.id = i.company_id
      left join public.invoices v on v.installment_id = i.id
      where i.status = 'paid' and i.amount_net > 0 and not c.is_demo and i.paid_at >= '2026-11-30'
        and (v.id is null or (v.status = 'error' and v.attempts < 6) or (v.status = 'issuing' and v.updated_at < now() - interval '10 minutes'))), '[]'::jsonb),
    'invoice_emails', coalesce((select jsonb_agg(v.id) from public.invoices v
      where v.status = 'issued' and v.emailed_at is null and v.created_at >= '2026-11-30'), '[]'::jsonb),
    -- proforme rămase deschise pe comenzi anulate
    'proforma_cancel', coalesce((select jsonb_agg(p.id) from public.proformas p
      join public.installments i on i.id = p.installment_id
      join public.subscriptions s on s.id = i.subscription_id
      where p.status = 'issued' and s.status = 'canceled' and i.status <> 'paid'), '[]'::jsonb)
  );
end $$;

create or replace function public.billing_doc(p_secret text, p_kind text, p_id uuid)
returns jsonb language plpgsql security definer set search_path to '' as $$
begin
  if not public.cron_ok(p_secret) then raise exception 'forbidden'; end if;
  if p_kind = 'proforma' then return (select to_jsonb(p) || jsonb_build_object('installment', to_jsonb(i), 'company', to_jsonb(c)) from public.proformas p join public.installments i on i.id = p.installment_id join public.companies c on c.id = p.company_id where p.id = p_id);
  else return (select to_jsonb(v) || jsonb_build_object('installment', to_jsonb(i), 'company', to_jsonb(c)) from public.invoices v left join public.installments i on i.id = v.installment_id join public.companies c on c.id = v.company_id where v.id = p_id);
  end if;
end $$;

revoke all on function public.billing_context(text, uuid), public.billing_claim(text, text, uuid),
  public.billing_finish(text, text, uuid, boolean, text, text, text, text, text, text, text),
  public.billing_mark(text, text, uuid, text, text), public.billing_queue(text, int), public.billing_doc(text, text, uuid) from public;
grant execute on function public.billing_context(text, uuid), public.billing_claim(text, text, uuid),
  public.billing_finish(text, text, uuid, boolean, text, text, text, text, text, text, text),
  public.billing_mark(text, text, uuid, text, text), public.billing_queue(text, int), public.billing_doc(text, text, uuid) to anon, authenticated;

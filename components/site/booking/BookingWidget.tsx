"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BUDGETS, LISTS, CMS, DURATION_MIN, SERVICES, TZ, addDays, localDay, type Service } from "@/lib/booking";
import { checks, type Check } from "@/lib/validate";

type FKey = "name" | "email" | "phone" | "company" | "website";
const CHECK: Record<FKey, (v: string) => Check> = {
  name: checks.contact,
  email: checks.email,
  phone: (v) => (!v.trim() ? { ok: false, msg: "Lasă-ne un număr de telefon." } : checks.phone(v)),
  company: (v) => (!v.trim() ? null : checks.name(v)),
  website: checks.domain,
};

function Mark({ c }: { c: Check }) {
  if (!c) return null;
  return c.ok ? (
    <span className="vmark ok" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-6.5" /></svg></span>
  ) : (
    <span className="vmark bad" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M5 5l6 6M11 5l-6 6" /></svg></span>
  );
}

type Days = Record<string, string[]>;
const WD = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];
const MONTHS = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];
const fmt = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("ro-RO", { timeZone: TZ, ...o }).format(new Date(iso));
const time = (iso: string) => fmt(iso, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const dayLong = (day: string) => fmt(`${day}T12:00:00Z`, { weekday: "long", day: "numeric", month: "long" });
const dayShort = (day: string) => fmt(`${day}T12:00:00Z`, { weekday: "short", day: "numeric" });

const I = {
  clock: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  video: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3" /></svg>,
  globe: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>,
  cal: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>,
  prev: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>,
  next: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>,
  back: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>,
};

export default function BookingWidget({ service = "google-ads", compact = false }: { service?: Service; compact?: boolean }) {
  const svc = SERVICES[service];
  const router = useRouter();
  const [days, setDays] = useState<Days | null>(null);
  const [loadErr, setLoadErr] = useState("");
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [month, setMonth] = useState<string>(() => localDay(new Date()).slice(0, 7));
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");
  const [goal, setGoal] = useState("");
  const [budget, setBudget] = useState("");
  const [v, setV] = useState<Record<FKey, string>>({ name: "", email: "", phone: "", company: "", website: "" });
  const [touched, setTouched] = useState<Partial<Record<FKey, boolean>>>({});
  const st = (k: FKey) => { const c = CHECK[k](v[k]); if (!c) return null; return c.ok || touched[k] ? c : null; };
  const field = (k: FKey, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => {
    const c = st(k);
    return (
      <label>{label}
        <span className="vwrap">
          <input name={k} value={v[k]} onChange={(e) => setV((x) => ({ ...x, [k]: e.target.value }))} onBlur={() => setTouched((t) => ({ ...t, [k]: true }))} aria-invalid={c?.ok === false} {...props} />
          <Mark c={c} />
        </span>
        {c && !c.ok && <span className="bk-vmsg" role="alert">{c.msg}</span>}
      </label>
    );
  };

  const load = () => {
    setLoadErr("");
    fetch("/api/programare/sloturi", { cache: "no-store" })
      .then((r) => r.json())
      .then((j: { days?: Days; error?: string }) => {
        if (!j.days) throw new Error(j.error);
        setDays(j.days);
        const first = Object.keys(j.days)[0];
        if (first) { setDay((d) => d ?? first); setMonth(first.slice(0, 7)); }
      })
      .catch(() => setLoadErr("Nu am putut încărca orele libere."));
  };
  useEffect(load, []);

  const grid = useMemo(() => {
    const [y, m] = month.split("-").map(Number);
    const first = `${month}-01`;
    const lead = (new Date(`${first}T12:00:00Z`).getUTCDay() + 6) % 7;
    const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => addDays(first, i))] as (string | null)[];
  }, [month]);
  const keys = Object.keys(days ?? {});
  const minMonth = localDay(new Date()).slice(0, 7);
  const maxMonth = (keys[keys.length - 1] ?? minMonth).slice(0, 7);
  const shift = (n: number) => { const [y, m] = month.split("-").map(Number); const d = new Date(Date.UTC(y, m - 1 + n, 1)); setMonth(d.toISOString().slice(0, 7)); };
  const today = localDay(new Date());

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slot) return;
    const f = new FormData(e.currentTarget);
    const bad = (Object.keys(CHECK) as FKey[]).filter((k) => CHECK[k](v[k])?.ok === false);
    if (bad.length) { setTouched((t) => ({ ...t, ...Object.fromEntries(bad.map((k) => [k, true])) })); setErr("Verifică câmpurile marcate cu roșu."); return; }
    setSending(true); setErr("");
    try {
      const r = await fetch("/api/programare", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service, start: slot, name: f.get("name"), email: f.get("email"), phone: f.get("phone"), company: f.get("company"), website: f.get("website") || "", goal, budget, hp: f.get("hp") }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) {
        setErr(j.error || "Nu am putut salva programarea.");
        if (j.taken) { setStep(1); setSlot(null); load(); }
        setSending(false);
        return;
      }
      const first = String(f.get("name") || "").trim().split(/\s+/)[0];
      const gi = svc.goals.indexOf(goal);
      router.push(`/programare/confirmat?s=${encodeURIComponent(j.start)}&v=${service}&n=${encodeURIComponent(first)}${gi >= 0 ? `&g=${gi}` : ""}`);
    } catch {
      setErr("Conexiunea a eșuat. Încearcă din nou.");
      setSending(false);
    }
  }

  const info = (
    <aside className="bk-info">
      <div className="bk-brand"><img src="/logo-mark.svg" alt="" width={26} height={26} /><span>LUNAR</span></div>
      <h3>{svc.title}</h3>
      <ul>
        <li>{I.clock}{DURATION_MIN} de minute</li>
        <li>{I.video}Google Meet</li>
        <li>{I.globe}Ora României</li>
        {slot && <li className="bk-picked">{I.cal}<span><b>{dayLong(localDay(new Date(slot)))}</b>ora {time(slot)}–{time(new Date(new Date(slot).getTime() + DURATION_MIN * 60000).toISOString())}</span></li>}
      </ul>
      {!compact && step === 1 && <p className="bk-note">Gratuit și fără obligații. {service === "mentenanta" ? "Ne uităm împreună la site și îți spunem ce riscuri are acum și ce reparăm primul." : service === "email-marketing" ? "Îți spunem ce automatizări pornim primele și ce venit din email e realist." : service === "website" ? "Îți spunem ce tip de site ți se potrivește și cât costă." : "Îți spunem ce campanii au sens și cât costă o cerere în domeniul tău."}</p>}
    </aside>
  );

  if (step === 2 && slot) {
    return (
      <div className={`bk bk-s2${compact ? " bk-compact" : ""}`}>
        {info}
        <form className="bk-form" onSubmit={submit}>
          <button type="button" className="bk-back" onClick={() => setStep(1)}>{I.back}Schimbă ora</button>
          <div className="bk-row2">
            {field("name", "Nume și prenume *", { required: true, maxLength: 120, autoComplete: "name", placeholder: "Nume Prenume" })}
            {field("email", "Email *", { type: "email", required: true, maxLength: 200, autoComplete: "email", placeholder: "nume@firma.ro" })}
          </div>
          {svc.ask !== "website" ? field("phone", "Telefon (WhatsApp) *", { type: "tel", required: true, maxLength: 40, autoComplete: "tel", placeholder: "07xx xxx xxx" }) : (
            <div className="bk-row2">
              {field("phone", "Telefon (WhatsApp) *", { type: "tel", required: true, maxLength: 40, autoComplete: "tel", placeholder: "07xx xxx xxx" })}
              {field("company", "Firma", { maxLength: 160, autoComplete: "organization", placeholder: "Denumirea firmei" })}
            </div>
          )}
          {svc.ask === "website" && field("website", "Site-ul actual", { maxLength: 300, placeholder: "exemplu.ro" })}
          {svc.ask === "list" && field("website", "Site-ul sau magazinul online", { maxLength: 300, placeholder: "magazin.ro" })}
          {svc.ask === "cms" && field("website", "Adresa site-ului", { maxLength: 300, placeholder: "firma.ro" })}
          <fieldset><legend>Ce vrei să obții?</legend><div className="bk-chips">{svc.goals.map((g) => <button type="button" key={g} className={goal === g ? "on" : ""} aria-pressed={goal === g} onClick={() => setGoal(goal === g ? "" : g)}>{g}</button>)}</div></fieldset>
          {svc.ask === "cms" && <fieldset><legend>Pe ce platformă e site-ul</legend><div className="bk-chips">{CMS.map((b) => <button type="button" key={b} className={budget === b ? "on" : ""} aria-pressed={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>{b}</button>)}</div></fieldset>}
          {svc.ask === "list" && <fieldset><legend>Câți abonați ai în listă, aproximativ</legend><div className="bk-chips">{LISTS.map((b) => <button type="button" key={b} className={budget === b ? "on" : ""} aria-pressed={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>{b}</button>)}</div></fieldset>}
          {svc.ask === "budget" && <fieldset><legend>Buget lunar de reclame, aproximativ</legend><div className="bk-chips">{BUDGETS.map((b) => <button type="button" key={b} className={budget === b ? "on" : ""} aria-pressed={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>{b}</button>)}</div></fieldset>}
          <input name="hp" tabIndex={-1} autoComplete="off" className="bk-hp" aria-hidden="true" />
          {err && <p className="bk-err" role="alert">{err}</p>}
          <button className="btn btn-accent bk-submit" disabled={sending}>{sending ? "Se salvează…" : "Confirmă programarea"}</button>
          <p className="bk-legal">Primești confirmarea și memento-urile pe email. Datele sunt folosite conform <a href="/legal/confidentialitate" target="_blank">politicii de confidențialitate</a>.</p>
        </form>
      </div>
    );
  }

  return (
    <div className={`bk${compact ? " bk-compact" : ""}`}>
      {info}
      <div className="bk-cal">
        <div className="bk-cal-h">
          <b>{MONTHS[Number(month.slice(5)) - 1]} <span>{month.slice(0, 4)}</span></b>
          <div><button type="button" onClick={() => shift(-1)} disabled={month <= minMonth} aria-label="Luna anterioară">{I.prev}</button><button type="button" onClick={() => shift(1)} disabled={month >= maxMonth} aria-label="Luna următoare">{I.next}</button></div>
        </div>
        <div className="bk-grid" role="grid">
          {WD.map((w) => <span key={w} className="bk-wd">{w}</span>)}
          {grid.map((d, i) => {
            if (!d) return <span key={`e${i}`} />;
            const open = Boolean(days?.[d]);
            return <button type="button" key={d} disabled={!open} className={`${open ? "open" : ""}${day === d ? " on" : ""}${d === today ? " today" : ""}`} onClick={() => { setDay(d); setSlot(null); }} aria-label={dayLong(d)}>{Number(d.slice(8))}</button>;
          })}
        </div>
        {!days && !loadErr && <p className="bk-muted">Se încarcă orele libere…</p>}
        {loadErr && <p className="bk-err">{loadErr} <button type="button" onClick={load}>Reîncearcă</button></p>}
      </div>
      <div className="bk-slots">
        <div className="bk-slots-h"><b>{day ? dayShort(day) : "Alege o zi"}</b><span>24h</span></div>
        <div className="bk-slots-l">
          {day && (days?.[day] ?? []).map((s) => (
            <button type="button" key={s} className={slot === s ? "on" : ""} onClick={() => { setSlot(s); setStep(2); }}>{time(s)}</button>
          ))}
          {days && day && !(days[day] ?? []).length && <p className="bk-muted">Nicio oră liberă în această zi.</p>}
        </div>
      </div>
    </div>
  );
}

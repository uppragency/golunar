import { getAdminData } from "@/lib/admin-data";
import { LEAD_STATUS } from "@/lib/admin-ops";
import { updateLead } from "@/app/admin/actions";
import { setBookingStatus, toggleFollowup } from "./actions";
import { Pill } from "@/components/app/charts";
import { fmtTime, fmtDayYear } from "@/lib/booking";
import { KIND_LABEL } from "@/lib/booking-emails";

export const metadata = { title: "Lead-uri Google Ads" };
export const dynamic = "force-dynamic";

type Mail = { kind: keyof typeof KIND_LABEL; send_at: string; status: string };
type Row = {
  id: string; starts_at: string; ends_at: string; name: string; email: string; phone: string | null; company: string | null; goal: string | null; budget: string | null; notes: string | null;
  marketing: boolean; status: string; followup_stopped_at: string | null; created_at: string; lead_id: string | null;
  leads: { status: string; note: string | null } | null; booking_emails: Mail[];
};

const BOOK: Record<string, [string, "acc" | "warn" | "ok" | "bad"]> = { booked: ["Programat", "acc"], done: ["Discuție ținută", "ok"], no_show: ["Nu a venit", "warn"], cancelled: ["Anulat", "bad"] };
const MAIL: Record<string, [string, string]> = {
  pending: ["Urmează", "mail-p"], claimed: ["Se trimite", "mail-p"], scheduled: ["Programat", "mail-s"], sent: ["Trimis", "mail-ok"],
  skipped: ["Oprit", "mail-x"], cancelled: ["Anulat", "mail-x"], failed: ["Eroare", "mail-bad"],
};
const short = (iso: string) => new Intl.DateTimeFormat("ro-RO", { timeZone: "Europe/Bucharest", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(iso));
const FOLLOW = ["post", "n1", "n2", "n3", "n4"] as const;
const REMIND = ["confirm", "r24h", "r2h", "r10m"] as const;

/** Pragul din fluxul de emailuri la care a ajuns lead-ul. */
function stage(r: Row) {
  const by = Object.fromEntries(r.booking_emails.map((m) => [m.kind, m]));
  if (r.status === "cancelled") return "Programare anulată";
  if (r.leads?.status === "won") return "Client: follow-up oprit";
  if (r.followup_stopped_at) return "Follow-up oprit manual";
  const sent = FOLLOW.filter((k) => by[k]?.status === "sent");
  if (sent.length) return `${KIND_LABEL[sent[sent.length - 1]]} trimis${sent.length === 5 ? " · flux încheiat" : ""}`;
  if (new Date(r.starts_at) > new Date()) return "Înainte de discuție";
  return "După discuție, urmează emailul cu prețuri";
}

export default async function GoogleAdsLeads({ searchParams }: { searchParams: Promise<{ s?: string; v?: string }> }) {
  const db = (await getAdminData()).s.supabase;
  const { s = "all", v } = await searchParams;
  const TABS = { "google-ads": "Google Ads", "email-marketing": "Email marketing", mentenanta: "Mentenanță website" } as const;
  const svc = (v && v in TABS ? v : "google-ads") as keyof typeof TABS;
  const label = TABS[svc];
  const { data } = await db.from("bookings")
    .select("id, starts_at, ends_at, name, email, phone, company, goal, budget, notes, marketing, status, followup_stopped_at, created_at, lead_id, leads(status, note), booking_emails(kind, send_at, status)")
    .eq("service", svc).order("starts_at", { ascending: false }).limit(300);
  const rows = ((data ?? []) as unknown as Row[]);
  const now = Date.now();
  const filt = rows.filter((r) => s === "all" ? true : s === "upcoming" ? r.status === "booked" && new Date(r.starts_at).getTime() > now : s === "won" ? r.leads?.status === "won" : s === "followup" ? r.status !== "cancelled" && !r.followup_stopped_at && r.leads?.status !== "won" && new Date(r.ends_at).getTime() < now : r.status === s);
  const cnt = (k: string) => rows.filter((r) => k === "all" ? true : k === "upcoming" ? r.status === "booked" && new Date(r.starts_at).getTime() > now : k === "won" ? r.leads?.status === "won" : k === "followup" ? r.status !== "cancelled" && !r.followup_stopped_at && r.leads?.status !== "won" && new Date(r.ends_at).getTime() < now : r.status === k).length;
  const sentTotal = (k: string) => rows.filter((r) => r.booking_emails.some((m) => m.kind === k && m.status === "sent")).length;

  return (
    <div>
      <div className="topbar"><div><h1>Lead-uri {label}</h1><p>Programările din pagina {label}, cu statusul discuției și pragul din fluxul de emailuri.</p></div><div className="filters">{(Object.keys(TABS) as (keyof typeof TABS)[]).map((k) => <a key={k} className={svc === k ? "on" : ""} href={`/admin/lead-uri/google-ads${k === "google-ads" ? "" : `?v=${k}`}`}>{TABS[k]}</a>)}</div></div>
      <div className="kpis" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, marginBottom: 16 }}>
        {[["Programări", rows.length], ["Urmează", cnt("upcoming")], ["Discuții ținute", cnt("done")], ["Clienți", cnt("won")], ["Email prețuri trimis", sentTotal("post")], ["Follow-up 4 trimis", sentTotal("n4")]].map(([l, v]) => (
          <div className="panel" key={String(l)} style={{ padding: 16 }}><small className="muted">{l}</small><div style={{ fontSize: 26, fontWeight: 600 }}>{v}</div></div>
        ))}
      </div>
      <div className="filters" style={{ marginBottom: 12 }}>
        {[["all", "Toate"], ["upcoming", "Urmează"], ["done", "Ținute"], ["no_show", "Nu au venit"], ["followup", "În follow-up"], ["won", "Clienți"], ["cancelled", "Anulate"]].map(([k, l]) => (
          <a key={k} href={`?s=${k}${svc === "google-ads" ? "" : `&v=${svc}`}`} className={s === k ? "on" : ""}>{l} · {cnt(k)}</a>
        ))}
      </div>
      <div className="panel">
        {filt.length ? filt.map((r) => {
          const by = Object.fromEntries(r.booking_emails.map((m) => [m.kind, m]));
          const ls = r.leads?.status ?? "new";
          return (
            <div className="lrow bkr" key={r.id}>
              <div className="lead-h">
                <div>
                  <b>{r.name}</b>{r.company ? ` · ${r.company}` : ""}
                  <small>{fmtDayYear(new Date(r.starts_at))}, ora {fmtTime(new Date(r.starts_at))} · programat pe {short(r.created_at)}</small>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><Pill tone={BOOK[r.status][1]}>{BOOK[r.status][0]}</Pill><Pill tone={LEAD_STATUS[ls][1]}>{LEAD_STATUS[ls][0]}</Pill></div>
              </div>
              <div className="bkr-d">
                <span><a href={`mailto:${r.email}`}>{r.email}</a></span>
                {r.phone && <span><a href={`tel:${r.phone.replace(/\s/g, "")}`}>{r.phone}</a> · <a href={`https://wa.me/${r.phone.replace(/\D/g, "").replace(/^0/, "40")}`} target="_blank">WhatsApp</a></span>}
                {r.goal && <span>Obiectiv: {r.goal}</span>}
                {r.budget && <span>Buget: {r.budget}</span>}
                <span>Marketing: {r.marketing ? "da" : "nu"}</span>
              </div>
              {r.notes && <p className="muted" style={{ margin: "6px 0 0", fontSize: 13 }}>{r.notes}</p>}
              <div className="bkr-stage"><b>Prag:</b> {stage(r)}</div>
              <div className="bkr-mails">
                {[...REMIND, ...FOLLOW].map((k) => {
                  const m = by[k];
                  const [lbl, cls] = m ? MAIL[m.status] ?? [m.status, "mail-p"] : ["Nu se trimite", "mail-x"];
                  return <div key={k} className={`bkr-m ${cls}`} title={m ? short(m.send_at) : ""}><span>{KIND_LABEL[k]}</span><b>{lbl}</b>{m && <small>{short(m.send_at)}</small>}</div>;
                })}
              </div>
              <div className="bkr-act">
                {(["done", "no_show", "cancelled"] as const).filter((x) => x !== r.status).map((x) => (
                  <form key={x} action={setBookingStatus}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="status" value={x} /><button className="btn-plain sm">{BOOK[x][0]}</button></form>
                ))}
                {r.status !== "cancelled" && (
                  <form action={toggleFollowup}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="stop" value={r.followup_stopped_at ? "0" : "1"} /><button className="btn-plain sm">{r.followup_stopped_at ? "Repornește follow-up" : "Oprește follow-up"}</button></form>
                )}
                {r.lead_id && (["contacted", "won", "lost"] as const).filter((x) => x !== ls).map((x) => (
                  <form key={x} action={updateLead}><input type="hidden" name="id" value={r.lead_id!} /><input type="hidden" name="status" value={x} /><input type="hidden" name="note" value={r.leads?.note ?? ""} /><button className="btn-plain sm">{LEAD_STATUS[x][0]}</button></form>
                ))}
              </div>
            </div>
          );
        }) : <p className="muted">Nicio programare aici încă.</p>}
      </div>
      <p className="muted" style={{ fontSize: 12, marginTop: 14 }}>Fluxul: confirmare imediată, memento cu 24 de ore, 2 ore și 10 minute înainte, emailul cu prețuri la 30 de minute după discuție, apoi 4 follow-up-uri săptămânale. Follow-up-ul se oprește automat când lead-ul e marcat Câștigat, când se dezabonează sau când programarea e anulată. Cine nu a venit nu primește cele 4 follow-up-uri.</p>
    </div>
  );
}

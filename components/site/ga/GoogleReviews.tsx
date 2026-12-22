import { Arrow } from "@/components/site/visuals";
import { GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL, REVIEWS, ratingSummary } from "@/lib/reviews";

const Star = () => <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path fill="#FBBC04" d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" /></svg>;
const Stars = ({ n }: { n: number }) => <span className="gr-stars" aria-label={`${n} din 5 stele`}>{Array.from({ length: n }, (_, i) => <Star key={i} />)}</span>;
const month = (d: string) => new Intl.DateTimeFormat("ro-RO", { month: "long", year: "numeric" }).format(new Date(`${d}T12:00:00Z`));

/** Recenziile Google pe pagina Google Ads (aceeași sursă ca restul site-ului: lib/reviews.ts). */
export default function GoogleReviews() {
  const r = ratingSummary();
  if (!r) return null;
  return (
    <section className="ga-sec gr" aria-labelledby="gr-h">
      <div className="wrap gr-in">
        <div className="gr-score rv">
          <div className="eyebrow">Recenzii Google</div>
          <h2 id="gr-h">Ce spun clienții. <span className="dim">Direct pe Google.</span></h2>
          <div className="gr-big"><b>{r.value.toFixed(1).replace(".", ",")}</b><div><Stars n={Math.round(r.value)} /><span>{r.count === 1 ? "1 recenzie" : `${r.count} recenzii`} pe profilul Google al LUNAR</span></div></div>
          <div className="gr-act">
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className="btn btn-ghost"><span className="ic"><Arrow /></span>Vezi pe Google</a>
            <a href={GOOGLE_WRITE_REVIEW_URL} target="_blank" rel="noopener" className="gr-write">Ai lucrat cu noi? Lasă o recenzie</a>
          </div>
        </div>
        <div className="gr-list">
          {REVIEWS.map((v) => (
            <figure key={v.author + v.date} className="gr-card rv">
              <div className="gr-top"><Stars n={v.rating} />{v.service && <span className="pill">{v.service}</span>}</div>
              <blockquote>„{v.text}”</blockquote>
              <figcaption>
                <span className="gr-av" aria-hidden="true">{v.author.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                <span><b>{v.author}</b><small>{[v.badge, month(v.date), "recenzie Google"].filter(Boolean).join(" · ")}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

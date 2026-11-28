/** Secțiunile de prezentare de pe /audit: ce primești, exemple reale (golunar.ro) și ghidul verificărilor. */

const PART1 = [
  "Scoruri Google Lighthouse pe mobil: viteză, SEO, accesibilitate, bune practici",
  "Fiecare problemă explicată: ce am găsit, de ce contează, cum se repară",
  "Ordonate după importanță: urgent, important, de îmbunătățit",
  "Viteza pe telefon (LCP, TBT, CLS), cu ținta pentru fiecare",
  "Ce funcționează deja pe site-ul tău",
];
const PART2 = [
  "Capturi de pe site-ul tău, pe telefon și desktop, adnotate",
  "Primul ecran: ce înțelege un vizitator în 3 secunde",
  "Drumul până la comandă sau cererea de ofertă",
  "Design, lizibilitate, contrast și încredere",
  "PDF cu planul de acțiune, ordonat după impact și efort",
];

const GUIDE: { t: string; d: string; items: string[] }[] = [
  { t: "Google și SEO tehnic", d: "Dacă Google te înțelege și te arată pentru căutările potrivite.", items: ["Titlu și descriere pentru rezultate", "Titlu principal (H1)", "Adresă canonică și indexare", "Date structurate (Schema.org)", "Text alternativ la imagini", "Previzualizare la distribuire"] },
  { t: "Viteză", d: "Cât așteaptă un client pe telefon, pe date mobile.", items: ["Încărcarea conținutului principal (LCP)", "Timp de blocare (TBT)", "Stabilitate vizuală (CLS)", "Răspunsul serverului", "Imagini și cod care încetinesc"] },
  { t: "Telefon", d: "Majoritatea vizitatorilor vin de pe mobil.", items: ["Pagina adaptată ecranului", "Butoane ușor de apăsat", "Text lizibil fără zoom", "Elemente care acoperă conținutul"] },
  { t: "Primul ecran și conversie", d: "Dacă vizitatorul înțelege ce oferi și ce are de făcut.", items: ["Promisiunea din primul ecran", "Butonul principal și unde duce", "Câți pași până la comandă", "Formulare și obstacole"] },
  { t: "Design și lizibilitate", d: "Dacă site-ul arată profesionist și se citește ușor.", items: ["Contrastul textului și al butoanelor", "Ierarhia titlurilor", "Consecvența culorilor și fonturilor", "Ordinea secțiunilor"] },
  { t: "Încredere", d: "Ce convinge un client nou să te aleagă.", items: ["Recenzii și dovezi", "Garanții și condiții clare", "Date firmă, ANPC, politici", "Prezență în presă și social"] },
];

export default function AuditShowcase() {
  return (
    <div className="au">
      <a href="#despre-audit" className="au-jump">
        <span className="au-jump-q">Ce conține auditul gratuit?</span>
        <span className="au-more"><span>Află mai multe</span><i aria-hidden="true">↓</i></span>
      </a>
      {/* Ce primești */}
      <section className="au-sec" id="despre-audit">
        <div className="au-head">
          <div className="eyebrow">Ce primești</div>
          <h2>Un audit în două părți. <span className="dim">Nu doar un scor.</span></h2>
          <p>Primești imediat analiza tehnică, scrisă pe înțelesul tău. În 24 de ore urmează analiza completă, făcută de noi pe site-ul tău, cu capturi și PDF.</p>
        </div>
        <div className="au-parts">
          <div className="au-part">
            <span className="au-tag ok">Partea 1 · imediat</span>
            <h3>Analiza tehnică pe email</h3>
            <ul>{PART1.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="au-part hl">
            <span className="au-tag acc">Partea 2 · în 24 de ore</span>
            <h3>Analiza completă, cu PDF</h3>
            <ul>{PART2.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* Exemplu: emailul */}
      <section className="au-sec">
        <div className="au-ex">
          <div className="au-phone"><img src="/audit/exemplu-email.webp" alt="Exemplu: prima parte a auditului pentru golunar.ro, pe telefon" width={520} height={1733} loading="lazy" /></div>
          <div className="au-ex-txt">
            <div className="eyebrow">Exemplu real · partea 1</div>
            <h2>Auditul pentru golunar.ro. <span className="dim">Așa arată emailul.</span></h2>
            <p>Am rulat auditul pe propriul nostru site. Scorurile sunt măsurate cu Google Lighthouse, pe mobil.</p>
            <div className="au-scores">
              <div><b>100</b><span>SEO</span></div>
              <div><b>100</b><span>Bune practici</span></div>
              <div><b>95</b><span>Accesibilitate</span></div>
            </div>
            <ul className="au-checks">
              <li>Titlu și descriere cu lungimi ideale pentru Google</li>
              <li>Un singur H1, care spune exact ce oferim</li>
              <li>Date structurate, adresă canonică, previzualizare la distribuire</li>
              <li>19 din 19 imagini cu text alternativ</li>
              <li>Peste 2.000 de cuvinte utile pe pagina principală</li>
            </ul>
            <p className="au-note">La site-ul tău, fiecare problemă găsită primește un card cu ce am găsit, de ce contează și soluția.</p>
          </div>
        </div>
      </section>

      {/* Exemplu: PDF */}
      <section className="au-sec">
        <div className="au-head">
          <div className="eyebrow">Exemplu real · partea 2</div>
          <h2>Raportul complet, în PDF. <span className="dim">Făcut pe site-ul tău.</span></h2>
          <p>Capturi adnotate, ce funcționează, ce costă vânzări și un plan de acțiune ordonat după impact. Mai jos, 4 pagini din exemplul pentru golunar.ro. Raportul tău are 8.</p>
        </div>
        <div className="au-pages">
          {[1, 2, 3, 4].map((n) => (
            <a key={n} href="/audit/exemplu-analiza-golunar.pdf" target="_blank" rel="noopener" className="au-page">
              <img src={`/audit/exemplu-p${n}.webp`} alt={`Exemplu de raport, pagina ${n}`} width={620} height={876} loading="lazy" />
            </a>
          ))}
        </div>
        <div className="au-dl"><a href="/audit/exemplu-analiza-golunar.pdf" target="_blank" rel="noopener" className="inl">Deschide exemplul PDF (4 pagini) ↗</a></div>
      </section>

      {/* Ghidul */}
      <section className="au-sec">
        <div className="au-head">
          <div className="eyebrow">Ghid</div>
          <h2>Ce verificăm. <span className="dim">Punct cu punct.</span></h2>
          <p>Prima parte acoperă verificările tehnice automate. A doua parte adaugă tot ce ține de design, conversie și încredere, analizat de noi.</p>
        </div>
        <div className="au-guide">
          {GUIDE.map((g) => (
            <div key={g.t} className="au-g">
              <h3>{g.t}</h3>
              <p>{g.d}</p>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pașii */}
      <section className="au-sec">
        <div className="au-head">
          <div className="eyebrow">Cum funcționează</div>
          <h2>Trei pași. <span className="dim">Primul durează un minut.</span></h2>
        </div>
        <ol className="au-steps">
          <li><span>Acum</span><h3>Introduci adresa site-ului</h3><p>Primești pe loc scorurile și analiza tehnică pe email.</p></li>
          <li><span>În 24 de ore</span><h3>Primești analiza completă</h3><p>Capturi adnotate de pe site-ul tău și PDF-ul cu planul de acțiune.</p></li>
          <li><span>Dacă vrei</span><h3>Le reparăm noi</h3><p>Site nou, cu toate problemele rezolvate, în 10 zile lucrătoare. Prima lună 4,99 lei, al tău după 12 plăți.</p></li>
        </ol>
        <div className="au-dl"><a href="#audit-form" className="btn btn-accent"><span>Fă auditul gratuit</span></a></div>
      </section>
    </div>
  );
}

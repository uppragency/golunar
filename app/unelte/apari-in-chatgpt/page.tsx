import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import CheckTool from "@/components/site/tools/CheckTool";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/apari-in-chatgpt";
const TITLE = "Apari în ChatGPT? Verifică dacă site-ul e pregătit pentru AI";
const DESC = "Verifică gratuit dacă ChatGPT, Perplexity, Claude și Gemini pot citi site-ul tău: acces în robots.txt, conținut fără JavaScript, date structurate și llms.txt.";

export const metadata: Metadata = {
  title: { absolute: "Apari în ChatGPT? Verificare gratuită pentru AI · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["Cum ajunge un site în răspunsurile ChatGPT?", "ChatGPT caută pe web cu propriii roboți și citește paginile găsite. Dacă roboții sunt blocați, dacă pagina e goală fără JavaScript sau dacă nu e clar cine ești și ce faci, site-ul nu e citat."],
  ["Unealta îmi spune dacă apar deja în ChatGPT?", "Nu. Verifică dacă site-ul e pregătit tehnic să fie citit. Dacă apari efectiv depinde și de conținut, de reputație și de întrebarea pusă. Pentru urmărire lunară există opțiunea Vizibilitate în AI."],
  ["E bine să blochez GPTBot?", "GPTBot colectează date pentru antrenarea modelelor. Îl poți bloca fără să ieși din ChatGPT Search, care folosește OAI-SearchBot și ChatGPT-User. Dacă le blochezi pe acestea, nu mai apari în căutările ChatGPT."],
  ["Ce este llms.txt?", "Un fișier text la adresa /llms.txt cu descrierea firmei și linkurile importante, scris pentru modelele AI. Este un standard nou, încă neadoptat de toți, dar ieftin de adăugat."],
  ["De ce contează datele structurate?", "Datele structurate (JSON-LD) spun explicit numele firmei, adresa, serviciile și răspunsurile la întrebări. Asistenții AI și Google le folosesc ca să fie siguri pe informație."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/unelte", "Unelte"], [PATH, "Apari în ChatGPT?"]]}
      eyebrow="Unealtă gratuită"
      title={<>Apari în ChatGPT? <span className="dim">Verifică dacă asistenții AI pot citi site-ul tău.</span></>}
      lede="Verificăm accesul roboților ChatGPT, Perplexity, Claude și Gemini, ce văd ei pe pagină fără JavaScript și dacă datele firmei sunt clare pentru ei."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Acces GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended", "Conținut vizibil fără JavaScript", "Date structurate și FAQPage", "llms.txt și sitemap"]), faqLd(FAQ)]}
    >
      <CheckTool endpoint="/api/verificare-ai" label="Adresa site-ului" placeholder="firmata.ro" button="Verifică pentru AI" note="Verificăm prima pagină și fișierele publice ale site-ului. Nu salvăm adresa și nu cerem email."
        cta={<p>Vrei să apari constant în răspunsurile AI? Opțiunea <Link href="/#abonamente" className="inl">Vizibilitate în AI</Link> optimizează site-ul și îți trimite lunar întrebările la care apari.</p>} />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Ce verificăm</h2>
        <ul>
          <li><strong>Roboții AI în robots.txt</strong>: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot și Google-Extended.</li>
          <li><strong>Conținut fără JavaScript</strong>: majoritatea roboților AI citesc doar HTML-ul inițial.</li>
          <li><strong>Date structurate</strong>: Organization sau LocalBusiness și întrebări frecvente (FAQPage).</li>
          <li><strong>llms.txt, titlu, descriere și sitemap</strong>.</li>
        </ul>
        <p>Pe larg, în ghidul <Link className="inl" href="/resurse/cum-apari-in-chatgpt">cum apari în ChatGPT</Link>.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}

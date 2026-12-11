import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { TOOLS } from "@/lib/tools";

export const metadata: Metadata = {
  title: { absolute: "Unelte gratuite pentru site-ul firmei · LUNAR" },
  description: "Unelte gratuite pentru firme: audit site, link și cod QR pentru recenzii Google, previzualizare în Google, semnătură de email și verificare accesibilitate.",
  alternates: { canonical: "/unelte" },
};

export default function Page() {
  return (
    <PageShell crumbs={[["/unelte", "Unelte gratuite"]]} eyebrow="Gratuit, fără cont" title={<>Unelte gratuite. <span className="dim">Pentru site-ul și prezența online a firmei.</span></>} lede="Verifică site-ul, adună recenzii, scrie titluri mai bune și arată profesionist în fiecare email.">
      <div className="wide-block">
        <div className="res hub">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="card">
              <span className="k">Unealtă gratuită</span>
              <div><h4>{t.title}</h4><p>{t.excerpt}</p></div>
              <span>{t.meta} <span className="go-arrow">→</span></span>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

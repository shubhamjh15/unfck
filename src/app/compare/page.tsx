import type { Metadata } from "next";
import Link from "next/link";
import { I } from "@/components/icons";
import { AppShell } from "@/components/shell/AppShell";
import { JsonLd } from "@/components/JsonLd";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { pageMeta } from "@/config/seo";
import { COMPETITORS, FACTS_CHECKED, FACTS_CHECKED_LABEL } from "@/registry/compare";
import "@/app/v2/compare-pages.css";

const year = FACTS_CHECKED.slice(0, 4);
export const metadata: Metadata = pageMeta({
  title: `UNFCK vs Smallpdf, iLovePDF, TinyPNG and more (${year})`,
  description: `UNFCK vs Smallpdf, iLovePDF, PDF24, Sejda, Adobe Acrobat, TinyPNG, Squoosh, iLoveIMG and CloudConvert: price, limits, sign-up and uploads.`,
  path: "/compare",
});

export default function CompareHub() {
  return (
    <AppShell crumb={<ol className="crumbs"><li aria-current="page">Compare</li></ol>}>
      <main id="main" className="vspage">
        <JsonLd data={graph(collectionPage({ name: "Compare UNFCK", description: "UNFCK compared with popular online PDF, image and file tools.", path: "/compare", items: COMPETITORS.map((c) => ({ name: `UNFCK vs ${c.name}`, path: `/compare/unfck-vs-${c.slug}` })) }), breadcrumb([["Home", "/"], ["Compare", "/compare"]]))} />
        <article className="vs">
          <header className="vs__head">
            <p className="label vs__kick">Compare · Checked {FACTS_CHECKED_LABEL}</p>
            <h1 className="vs__h1">UNFCK compared</h1>
            <p className="vs__lede">
              <strong>Short answer:</strong> UNFCK is free with no daily limits, no account and no uploads. Every comparison below says where the other tool is the better pick, with facts from its own website.
            </p>
          </header>
          <ul className="cmpx">
            {COMPETITORS.map((c) => (
              <li key={c.slug}>
                <Link href={`/compare/unfck-vs-${c.slug}`} className="cmpx__a">
                  <b>UNFCK vs {c.name}</b>
                  <span>{c.summary}</span>
                  <I.arrow size={18} />
                </Link>
                <Link href={`/alternatives/${c.slug}`} className="cmpx__alt ulink">
                  {c.name} alternatives
                </Link>
              </li>
            ))}
          </ul>
        </article>
        <AdSlot kind="banner" flush />
      </main>
      <AdPop />
    </AppShell>
  );
}

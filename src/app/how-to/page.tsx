import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { JsonLd } from "@/components/JsonLd";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { pageMeta } from "@/config/seo";
import { HOWTOS } from "@/registry/howto";
import { TOOL_MAP } from "@/registry";
import "@/app/v2/howto.css";

export const metadata: Metadata = pageMeta({
  title: "How-to guides: PDF, image and audio tasks, step by step",
  description: "Step-by-step answers for everyday jobs: compress or edit a PDF, convert HEIC to JPG, resize an image, trim a video, make a QR code, format JSON and more.",
  path: "/how-to",
});

const GROUPS: { id: string; h: string; cats: string[] }[] = [
  { id: "pdf", h: "PDF", cats: ["pdf"] },
  { id: "images", h: "Images", cats: ["image"] },
  { id: "video-audio", h: "Video and audio", cats: ["video", "audio"] },
  { id: "text-data", h: "Text, data and code", cats: [] },
];
const groupOf = (tool: string) => {
  const c = TOOL_MAP[tool]?.category ?? "";
  return GROUPS.find((g) => g.cats.includes(c))?.id ?? "text-data";
};

export default function HowToHub() {
  return (
    <AppShell crumb={<ol className="crumbs"><li aria-current="page">How-to</li></ol>}>
      <main id="main" className="htpage">
        <JsonLd data={graph(collectionPage({ name: "How-to guides", description: "Step-by-step answers for everyday file jobs.", path: "/how-to", items: HOWTOS.map((h) => ({ name: h.h1, path: `/how-to/${h.slug}` })) }), breadcrumb([["Home", "/"], ["How-to", "/how-to"]]))} />
        <p className="label">How-to</p>
        <h1 className="ht__h1">Everyday file jobs, answered</h1>
        <p className="ht__lede" style={{ marginTop: 16, color: "var(--text-2)", fontSize: "1.125rem", lineHeight: 1.55 }}>
          Each guide gives the short answer first, then the steps for your device. Built-in methods come from the maker&rsquo;s own help pages (Apple, Microsoft, Google and others), linked on every guide.
        </p>
        <nav className="hthub__jump" aria-label="Guide topics">
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`}>
              {g.h} <span>{HOWTOS.filter((h) => groupOf(h.tool) === g.id).length}</span>
            </a>
          ))}
        </nav>
        <section className="hthub__group" aria-labelledby="research-h">
          <h2 id="research-h" className="hthub__h2">Design and accessibility</h2>
          <ul className="hthub__list">
            <li>
              <Link href="/research/contrast-rounding">
                <b>Why a 4.50:1 contrast ratio can fail WCAG</b>
                <span>Compare two colours that round to the same value and download 100,719 test pairs.</span>
              </Link>
            </li>
          </ul>
        </section>
        {GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="hthub__group" aria-labelledby={`${g.id}-h`}>
            <h2 id={`${g.id}-h`} className="hthub__h2">
              {g.h}
            </h2>
            <ul className="hthub__list">
              {HOWTOS.filter((h) => groupOf(h.tool) === g.id).map((h) => (
                <li key={h.slug}>
                  <Link prefetch={false} href={`/how-to/${h.slug}`}>
                    <b>{h.h1}</b>
                    <span>{h.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <AdSlot kind="banner" flush />
      </main>
      <AdPop />
    </AppShell>
  );
}

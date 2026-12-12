import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "@/components/shell/AppShell";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { pageMeta } from "@/config/seo";
import { HOWTOS } from "@/registry/howto";
import "@/app/v2/howto.css";

export const metadata: Metadata = pageMeta({
  title: "How-to guides: PDF, image and audio tasks, step by step",
  description: "Step-by-step answers for everyday file jobs: compress a PDF, convert HEIC to JPG, merge, split and sign PDFs, reduce image size and more, on any device.",
  path: "/how-to",
});

export default function HowToHub() {
  return (
    <AppShell crumb={<ol className="crumbs"><li aria-current="page">How-to</li></ol>}>
      <main id="main" className="htpage">
        <JsonLd data={graph(collectionPage({ name: "How-to guides", description: "Step-by-step answers for everyday file jobs.", path: "/how-to", items: HOWTOS.map((h) => ({ name: h.h1, path: `/how-to/${h.slug}` })) }), breadcrumb([["Home", "/"], ["How-to", "/how-to"]]))} />
        <p className="label">How-to</p>
        <h1 className="ht__h1">Everyday file jobs, answered</h1>
        <p className="ht__lede" style={{ marginTop: 16, color: "var(--text-2)", fontSize: "1.125rem", lineHeight: 1.55 }}>
          Each guide gives the short answer first, then the steps for Windows, Mac, iPhone and Android, with the built-in methods taken from Apple, Microsoft and Google&rsquo;s own help pages.
        </p>
        <ul className="hthub__list">
          {HOWTOS.map((h) => (
            <li key={h.slug}>
              <Link href={`/how-to/${h.slug}`}>
                <b>{h.h1}</b>
                <span>{h.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </AppShell>
  );
}

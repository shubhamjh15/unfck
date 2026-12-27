"use client";

import { CopyButton } from "./Output";

/** "Link to this tool": a ready-made link for teachers, bloggers and forum answers (growth plan: earn real mentions). */
export function LinkThis({ url, name }: { url: string; name: string }) {
  const label = name.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const html = `<a href="${url}">${label}</a>`;
  return (
    <section aria-labelledby="link-this" className="linkthis">
      <h2 id="link-this">Link to this tool</h2>
      <p>Share {name} without including your input or results.</p>
      <div className="linkthis__row">
        <code className="linkthis__code" tabIndex={0}>
          {html}
        </code>
        <CopyButton text={html} label="Copy HTML" className="btn btn--ghost btn--sm" />
        <CopyButton text={url} label="Copy URL" className="btn btn--quiet btn--sm" />
      </div>
    </section>
  );
}

"use client";

import { CopyButton } from "./Output";

/** "Link to this tool": a ready-made link for teachers, bloggers and forum answers (growth plan: earn real mentions). */
export function LinkThis({ url, name }: { url: string; name: string }) {
  const html = `<a href="${url}">${name}</a> (free, runs in your browser)`;
  return (
    <section aria-labelledby="link-this" className="linkthis">
      <h2 id="link-this">Link to this tool</h2>
      <p>Writing a lesson, a blog post or a forum answer? Copy this link. The tool stays free and needs no sign-up, so it works for your readers too.</p>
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

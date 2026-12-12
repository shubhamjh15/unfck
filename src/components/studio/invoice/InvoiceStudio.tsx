"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { useHistory } from "../history";
import { SI } from "../icons";
import { pdfjs } from "../pdf/pdfdoc";
import { ColorField, ExportMenu, Section, Seg, SelectField, Studio, TextField, Toggle, UndoRedo, useToast } from "../Studio";
import { addDays, blank, COMMON_CURRENCIES, CURRENCIES, invoicePdf, itemId, KIND_LABEL, money, nextNumber, totals, type DocKind, type InvDoc, type Item } from "./model";

const DRAFT = "unfck:invoice:draft";
const ME = "unfck:invoice:me";

function PdfPreview({ bytes }: { bytes: Uint8Array | null }) {
  const box = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<string[]>([]);
  useEffect(() => {
    if (!bytes) return;
    let alive = true;
    (async () => {
      const P = await pdfjs();
      const doc = await P.getDocument({ data: bytes.slice() }).promise;
      const urls: string[] = [];
      const width = Math.min(1400, Math.round((box.current?.clientWidth ?? 800) * Math.min(2, devicePixelRatio || 1)));
      for (let i = 1; i <= doc.numPages; i++) {
        const pg = await doc.getPage(i);
        const v1 = pg.getViewport({ scale: 1 });
        const vp = pg.getViewport({ scale: width / v1.width });
        const c = document.createElement("canvas");
        c.width = Math.round(vp.width);
        c.height = Math.round(vp.height);
        await pg.render({ canvasContext: c.getContext("2d")!, viewport: vp, canvas: c } as Parameters<typeof pg.render>[0]).promise;
        urls.push(c.toDataURL("image/png"));
      }
      await doc.loadingTask.destroy();
      if (alive) setPages(urls);
    })().catch((e) => console.warn("invoice preview failed", e));
    return () => {
      alive = false;
    };
  }, [bytes]);
  return (
    <div className="iv-prev" ref={box}>
      {pages.map((u, i) => (
        <img key={i} src={u} alt={`Page ${i + 1} preview`} className="iv-page" />
      ))}
      {!pages.length && <div className="iv-page iv-page--loading" />}
    </div>
  );
}

export default function InvoiceStudio({ tool }: { tool: ToolDef }) {
  const h = useHistory<InvDoc>(blank());
  const d = h.state;
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [replaced, setReplaced] = useState(0);
  const [autosave, setAutosave] = useState(false);
  const toast = useToast();
  const show = toast.show;
  const t = useMemo(() => totals(d), [d]);

  // restore draft / remembered business details (only what the user chose to keep)
  useEffect(() => {
    try {
      const draft = localStorage.getItem(DRAFT);
      if (draft) {
        h.reset({ ...blank(), ...JSON.parse(draft) });
        setAutosave(true);
        return;
      }
      const me = localStorage.getItem(ME);
      if (me) h.reset({ ...blank(), from: JSON.parse(me) });
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!autosave) return;
    const id = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT, JSON.stringify(d));
      } catch {
        show("Couldn't save the draft (storage full?).");
      }
    }, 400);
    return () => clearTimeout(id);
  }, [d, autosave, show]);

  // regenerate the PDF (debounced): the preview IS the file
  useEffect(() => {
    const id = setTimeout(async () => {
      try {
        const r = await invoicePdf(d);
        setBytes(r.bytes);
        setReplaced(r.replaced);
      } catch (e) {
        show(e instanceof Error ? e.message : "Couldn't build the PDF.");
      }
    }, 250);
    return () => clearTimeout(id);
  }, [d, show]);

  const set = (p: Partial<InvDoc>, key?: string) => h.set((s) => ({ ...s, ...p }), key);
  const setFrom = (p: Partial<InvDoc["from"]>, key?: string) => h.set((s) => ({ ...s, from: { ...s.from, ...p } }), key);
  const setTo = (p: Partial<InvDoc["to"]>, key?: string) => h.set((s) => ({ ...s, to: { ...s.to, ...p } }), key);
  const setItem = (id: string, p: Partial<Item>, key?: string) => h.set((s) => ({ ...s, items: s.items.map((i) => (i.id === id ? { ...i, ...p } : i)) }), key);
  const moveItem = (id: string, dir: -1 | 1) =>
    h.set((s) => {
      const i = s.items.findIndex((x) => x.id === id);
      const j = i + dir;
      if (j < 0 || j >= s.items.length) return s;
      const items = [...s.items];
      [items[i], items[j]] = [items[j], items[i]];
      return { ...s, items };
    });
  const L = KIND_LABEL[d.kind];
  const curList = [...new Set([...COMMON_CURRENCIES, ...CURRENCIES])];
  const fname = `${L.title.toLowerCase().replace(/\s+/g, "-")}-${d.number.replace(/[^\w-]+/g, "")}`;

  const inspector = (
    <>
      <Section title="Document">
        <Seg<DocKind>
          name="Document type"
          value={d.kind}
          cols={3}
          options={[
            { value: "invoice", label: "Invoice" },
            { value: "quote", label: "Quote" },
            { value: "receipt", label: "Receipt" },
            { value: "po", label: "Purchase order" },
            { value: "proforma", label: "Proforma" },
          ]}
          onChange={(kind) => {
            const prefix = { invoice: "INV", quote: "QUO", receipt: "RCT", po: "PO", proforma: "PRO" }[kind];
            set({ kind, number: d.number.replace(/^[A-Z]+(?=-)/, prefix) });
          }}
        />
        <div className="srow">
          <TextField label={L.num} value={d.number} onChange={(number) => set({ number }, "num")} />
          <TextField label="PO / reference" value={d.po} onChange={(po) => set({ po }, "po")} placeholder="optional" />
        </div>
        <div className="srow">
          <label className="snum">
            <span>Date</span>
            <input type="date" className="sinput" value={d.issued} onChange={(e) => set({ issued: e.target.value, due: d.terms !== "custom" ? addDays(e.target.value, +d.terms) : d.due })} />
          </label>
          {L.due && (
            <label className="snum">
              <span>{L.due}</span>
              <input type="date" className="sinput" value={d.due} onChange={(e) => set({ due: e.target.value, terms: "custom" })} />
            </label>
          )}
        </div>
        {L.due && (
          <SelectField
            label="Terms"
            value={d.terms}
            options={[
              { value: "0", label: "Due on receipt" },
              { value: "7", label: "Net 7" },
              { value: "14", label: "Net 14" },
              { value: "30", label: "Net 30" },
              { value: "45", label: "Net 45" },
              { value: "60", label: "Net 60" },
              { value: "90", label: "Net 90" },
              { value: "custom", label: "Custom date" },
            ]}
            onChange={(terms) => set(terms === "custom" ? { terms } : { terms, due: addDays(d.issued, +terms) })}
          />
        )}
        <div className="srow">
          <SelectField label="Currency" value={d.currency} options={curList.map((c) => ({ value: c, label: `${c} · ${money(0, { currency: c, locale: d.locale }).replace(/[\d.,\s]/g, "") || c}` }))} onChange={(currency) => set({ currency })} />
          <SelectField label="Number format" value={d.locale} options={["en-US", "en-GB", "en-IN", "de-DE", "fr-FR", "es-ES", "it-IT", "nl-NL", "pt-BR", "ja-JP", "sv-SE", "pl-PL"].concat(d.locale && !/^(en-US|en-GB|en-IN|de-DE|fr-FR|es-ES|it-IT|nl-NL|pt-BR|ja-JP|sv-SE|pl-PL)$/.test(d.locale) ? [d.locale] : []).map((l) => ({ value: l, label: `${l} · ${money(1234.5, { currency: d.currency, locale: l })}` }))} onChange={(locale) => set({ locale })} />
        </div>
      </Section>
      <Section title="From (you)">
        <div className="iv-logo">
          {d.from.logo ? <img src={d.from.logo} alt="Logo" /> : <span>No logo</span>}
          <label className="sbtn">
            <SI.image size={14} /> {d.from.logo ? "Change" : "Add logo"}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              hidden
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  const b = await createImageBitmap(f);
                  const s = Math.min(1, 600 / b.width, 240 / b.height);
                  const c = document.createElement("canvas");
                  c.width = Math.round(b.width * s);
                  c.height = Math.round(b.height * s);
                  c.getContext("2d")!.drawImage(b, 0, 0, c.width, c.height);
                  setFrom({ logo: c.toDataURL("image/png") });
                } catch {
                  toast.show("That logo couldn't be opened.");
                }
              }}
            />
          </label>
          {d.from.logo && (
            <button type="button" className="sbtn sbtn--icon" aria-label="Remove logo" onClick={() => setFrom({ logo: null })}>
              <SI.trash size={14} />
            </button>
          )}
        </div>
        <TextField label="Business name" value={d.from.name} onChange={(name) => setFrom({ name }, "fn")} />
        <TextField label="Address" area value={d.from.address} onChange={(address) => setFrom({ address }, "fa")} />
        <div className="srow">
          <TextField label="Email" value={d.from.email} onChange={(email) => setFrom({ email }, "fe")} />
          <TextField label="Phone" value={d.from.phone} onChange={(phone) => setFrom({ phone }, "fp")} />
        </div>
        <TextField label="Tax / VAT ID" value={d.from.taxId} onChange={(taxId) => setFrom({ taxId }, "ft")} placeholder="optional" />
        <button
          type="button"
          className="sbtn"
          onClick={() => {
            try {
              localStorage.setItem(ME, JSON.stringify(d.from));
              toast.show("Your details will be pre-filled next time (stored only in this browser).");
            } catch {
              toast.show("Couldn't save (storage blocked).");
            }
          }}
        >
          <SI.check size={14} /> Remember my details on this device
        </button>
      </Section>
      <Section title={L.to}>
        <TextField label="Name / company" value={d.to.name} onChange={(name) => setTo({ name }, "tn")} />
        <TextField label="Address" area value={d.to.address} onChange={(address) => setTo({ address }, "ta")} />
        <TextField label="Email" value={d.to.email} onChange={(email) => setTo({ email }, "te")} placeholder="optional" />
        {(d.kind === "invoice" || d.kind === "po" || d.kind === "proforma") && <TextField label="Ship to (optional)" area value={d.shipTo} onChange={(shipTo) => set({ shipTo }, "ship")} />}
      </Section>
      <Section title={`Items · ${d.items.length}`}>
        <div className="iv-items">
          {d.items.map((it, i) => (
            <div key={it.id} className="iv-item">
              <textarea className="sinput sarea" rows={2} value={it.desc} placeholder="Description" aria-label={`Item ${i + 1} description`} onChange={(e) => setItem(it.id, { desc: e.target.value }, `d-${it.id}`)} />
              <div className="iv-item__nums">
                <label className="snum">
                  <span>Qty</span>
                  <input type="number" className="sinput" step="any" value={it.qty} aria-label={`Item ${i + 1} quantity`} onChange={(e) => setItem(it.id, { qty: +e.target.value }, `q-${it.id}`)} />
                </label>
                <label className="snum">
                  <span>Price</span>
                  <input type="number" className="sinput" step="any" value={it.price} aria-label={`Item ${i + 1} price`} onChange={(e) => setItem(it.id, { price: +e.target.value }, `p-${it.id}`)} />
                </label>
                <label className="snum">
                  <span>Tax %</span>
                  <input type="number" className="sinput" step="any" min={0} value={it.tax} aria-label={`Item ${i + 1} tax`} onChange={(e) => setItem(it.id, { tax: +e.target.value }, `t-${it.id}`)} />
                </label>
              </div>
              <div className="iv-item__foot">
                <b>{money((+it.qty || 0) * (+it.price || 0), d)}</b>
                <button type="button" className="sbtn sbtn--icon" aria-label="Move up" onClick={() => moveItem(it.id, -1)} disabled={i === 0}>
                  <SI.up size={14} />
                </button>
                <button type="button" className="sbtn sbtn--icon" aria-label="Move down" onClick={() => moveItem(it.id, 1)} disabled={i === d.items.length - 1}>
                  <SI.down size={14} />
                </button>
                <button type="button" className="sbtn sbtn--icon" aria-label={`Delete item ${i + 1}`} onClick={() => h.set((s) => ({ ...s, items: s.items.filter((x) => x.id !== it.id) }))}>
                  <SI.trash size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="sbtn" onClick={() => h.set((s) => ({ ...s, items: [...s.items, { id: itemId(), desc: "", qty: 1, price: 0, tax: s.items[s.items.length - 1]?.tax ?? 0 }] }))}>
          <SI.plus size={14} /> Add item
        </button>
      </Section>
      <Section title="Totals">
        <div className="srow">
          <label className="snum">
            <span>Discount</span>
            <input type="number" className="sinput" min={0} step="any" value={d.discount} onChange={(e) => set({ discount: +e.target.value }, "disc")} />
          </label>
          <Seg name="Discount type" value={d.discountType} options={[{ value: "pct", label: "%" }, { value: "amt", label: d.currency }]} onChange={(discountType) => set({ discountType })} />
        </div>
        <div className="srow">
          <label className="snum">
            <span>Shipping</span>
            <input type="number" className="sinput" min={0} step="any" value={d.shipping} onChange={(e) => set({ shipping: +e.target.value }, "ship$")} />
          </label>
          <label className="snum">
            <span>Amount paid</span>
            <input type="number" className="sinput" min={0} step="any" value={d.paid} onChange={(e) => set({ paid: +e.target.value }, "paid")} />
          </label>
        </div>
        <dl className="iv-totals">
          <dt>Subtotal</dt>
          <dd>{money(t.subtotal, d)}</dd>
          {t.discount > 0 && (
            <>
              <dt>Discount</dt>
              <dd>-{money(t.discount, d)}</dd>
            </>
          )}
          {t.taxes.map(([r, v]) => (
            <span key={r} style={{ display: "contents" }}>
              <dt>Tax {r}%</dt>
              <dd>{money(v, d)}</dd>
            </span>
          ))}
          <dt>
            <b>Total</b>
          </dt>
          <dd>
            <b>{money(t.total, d)}</b>
          </dd>
          {+d.paid > 0 && (
            <>
              <dt>Balance due</dt>
              <dd>{money(t.balance, d)}</dd>
            </>
          )}
        </dl>
      </Section>
      <Section title="Notes & payment">
        {d.kind !== "quote" && d.kind !== "po" && <TextField label="Payment details" area value={d.payment} onChange={(payment) => set({ payment }, "pay")} />}
        <TextField label="Notes / terms" area value={d.notes} onChange={(notes) => set({ notes }, "notes")} />
      </Section>
      <Section title="Style">
        <Seg name="Template" value={d.template} options={[{ value: "clean", label: "Clean" }, { value: "bold", label: "Bold" }, { value: "minimal", label: "Minimal" }]} onChange={(template) => set({ template })} />
        <ColorField label="Accent" value={d.accent} onChange={(accent) => set({ accent }, "acc")} swatches={["#0b6e4f", "#111111", "#1a3fb8", "#b3261e", "#7a3cff", "#c2410c", "#0e7490", "#be185d", "#4d7c0f", "#334155"]} />
        <Seg name="Paper size" value={d.page} options={[{ value: "A4", label: "A4" }, { value: "Letter", label: "US Letter" }]} onChange={(page) => set({ page })} />
      </Section>
      <Section title="Drafts">
        <Toggle label="Autosave draft in this browser" checked={autosave} onChange={(v) => { setAutosave(v); if (!v) try { localStorage.removeItem(DRAFT); } catch { /* ignore */ } }} />
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => { h.set((s) => ({ ...s, number: nextNumber(s.number), issued: new Date().toISOString().slice(0, 10), due: s.terms === "custom" ? s.due : addDays(new Date().toISOString().slice(0, 10), +s.terms), paid: 0 })); toast.show("Next number, same client and items."); }}>
            Next number
          </button>
          <button type="button" className="sbtn" onClick={() => { const b = blank(); h.set({ ...b, from: d.from, currency: d.currency, locale: d.locale, accent: d.accent, template: d.template, number: nextNumber(d.number), items: [{ id: itemId(), desc: "", qty: 1, price: 0, tax: 0 }], to: { name: "", address: "", email: "" }, notes: d.notes, payment: d.payment }); }}>
            New blank
          </button>
        </div>
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => { const b = new Blob([JSON.stringify(d, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `${fname}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); }}>
            Save .json
          </button>
          <label className="sbtn">
            Load .json
            <input type="file" accept="application/json,.json" hidden onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; try { h.set({ ...blank(), ...JSON.parse(await f.text()) }); toast.show("Loaded."); } catch { toast.show("That file isn't a saved document."); } }} />
          </label>
        </div>
      </Section>
    </>
  );

  return (
    <div className="st-wrap">
      <Studio
        tips={["Fill in From (you) once; press Remember my details to keep them in this browser only.", "Add line items with quantity, price, tax and discount. Totals update as you type.", "Choose invoice, quote, receipt or purchase order under Document, and set currency and number format.", "Drafts can autosave in this browser; nothing is sent anywhere.", "Download PDF makes a real PDF on your device."]}
        tool={tool}
        wide
        inspector={inspector}
        status={
          <>
            <span>
              {L.title} <b>{d.number}</b>
            </span>
            <span>
              Total <b>{money(t.total, d)}</b>
            </span>
            <span>
              Items <b>{d.items.length}</b>
            </span>
            {replaced > 0 && <b style={{ color: "var(--danger)" }}>{replaced} character(s) not supported by PDF standard fonts were replaced</b>}
          </>
        }
        center={<UndoRedo undo={h.undo} redo={h.redo} canUndo={h.canUndo} canRedo={h.canRedo} />}
        actions={
          <ExportMenu
            label="Download PDF"
            formats={["pdf"]}
            scales={[1]}
            name={fname}
            dims={() => `${d.page} · vector PDF with selectable text`}
            run={async () => new Blob([(await invoicePdf(d)).bytes as BlobPart], { type: "application/pdf" })}
          />
        }
      >
        <div className="iv-scroll">
          <PdfPreview bytes={bytes} />
        </div>
        {toast.node}
      </Studio>
    </div>
  );
}

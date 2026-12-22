import { movingDefault } from "@/runtime/moving";
/**
 * Business documents (invoice, quote, receipt, purchase order, proforma):
 * data model, totals, and a vector PDF writer (pdf-lib, standard fonts).
 */

export type DocKind = "invoice" | "quote" | "receipt" | "po" | "proforma";

export interface Item {
  id: string;
  desc: string;
  qty: number;
  price: number;
  tax: number; // percent
}

export interface InvDoc {
  kind: DocKind;
  number: string;
  issued: string; // yyyy-mm-dd
  due: string;
  terms: string; // "0", "7", "14", "30", "60", "custom"
  po: string;
  currency: string;
  locale: string;
  from: { name: string; address: string; email: string; phone: string; taxId: string; logo: string | null };
  to: { name: string; address: string; email: string };
  shipTo: string;
  items: Item[];
  discount: number;
  discountType: "pct" | "amt";
  shipping: number;
  paid: number;
  notes: string;
  payment: string;
  accent: string;
  page: "A4" | "Letter";
  template: "clean" | "bold" | "minimal";
}

export const KIND_LABEL: Record<DocKind, { title: string; num: string; to: string; due: string | null }> = {
  invoice: { title: "Invoice", num: "Invoice no.", to: "Bill to", due: "Due date" },
  quote: { title: "Quote", num: "Quote no.", to: "Prepared for", due: "Valid until" },
  receipt: { title: "Receipt", num: "Receipt no.", to: "Received from", due: null },
  po: { title: "Purchase Order", num: "PO no.", to: "Vendor", due: "Delivery by" },
  proforma: { title: "Proforma Invoice", num: "Proforma no.", to: "Bill to", due: "Valid until" },
};

let n = 0;
export const itemId = () => `it${Date.now().toString(36)}${n++}`;

export const today = () => String(movingDefault("today"));
export const addDays = (iso: string, d: number) => {
  const t = new Date(iso + "T12:00:00Z");
  t.setUTCDate(t.getUTCDate() + d);
  return t.toISOString().slice(0, 10);
};

export function blank(): InvDoc {
  return {
    kind: "invoice",
    number: "INV-0001",
    issued: today(),
    due: addDays(today(), 14),
    terms: "14",
    po: "",
    currency: "USD",
    locale: typeof navigator !== "undefined" ? navigator.language : "en-US",
    from: { name: "Your Studio", address: "12 Example Street\nSpringfield 01234", email: "billing@example.com", phone: "", taxId: "", logo: null },
    to: { name: "Client Co.", address: "99 Client Avenue\nRivertown 56789", email: "" },
    shipTo: "",
    items: [
      { id: itemId(), desc: "Design sprint (5 days)", qty: 1, price: 3200, tax: 0 },
      { id: itemId(), desc: "Prototype revisions", qty: 6, price: 95, tax: 0 },
    ],
    discount: 0,
    discountType: "pct",
    shipping: 0,
    paid: 0,
    notes: "Thank you for your business.",
    payment: "Bank transfer\nIBAN: XX00 0000 0000 0000\nReference: invoice number",
    accent: "#b3121c",
    page: "A4",
    template: "clean",
  };
}

const r2 = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100;

export function totals(d: InvDoc) {
  const lines = d.items.map((i) => ({ ...i, amount: r2((+i.qty || 0) * (+i.price || 0)) }));
  const subtotal = r2(lines.reduce((s, l) => s + l.amount, 0));
  const discount = r2(d.discountType === "pct" ? (subtotal * Math.max(0, Math.min(100, d.discount || 0))) / 100 : Math.min(subtotal, Math.max(0, d.discount || 0)));
  const ratio = subtotal ? (subtotal - discount) / subtotal : 0;
  // tax is applied to each line after its share of the discount
  const taxes = new Map<number, number>();
  for (const l of lines) if (l.tax) taxes.set(l.tax, r2((taxes.get(l.tax) ?? 0) + l.amount * ratio * (l.tax / 100)));
  const tax = r2([...taxes.values()].reduce((s, v) => s + v, 0));
  const total = r2(subtotal - discount + tax + (+d.shipping || 0));
  const balance = r2(total - (+d.paid || 0));
  return { lines, subtotal, discount, taxes: [...taxes.entries()].sort((a, b) => a[0] - b[0]), tax, total, balance };
}

export function money(v: number, d: Pick<InvDoc, "currency" | "locale">, display: "symbol" | "code" = "symbol") {
  try {
    return new Intl.NumberFormat(d.locale || "en-US", { style: "currency", currency: d.currency, currencyDisplay: display }).format(v);
  } catch {
    return `${d.currency} ${v.toFixed(2)}`;
  }
}

export function fmtDate(iso: string, locale: string) {
  if (!iso) return "";
  try {
    return new Date(iso + "T12:00:00").toLocaleDateString(locale || "en-US", { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return iso;
  }
}

/** Next document number: INV-0007 -> INV-0008, keeps padding and prefix. */
export function nextNumber(num: string) {
  const m = /^(.*?)(\d+)(\D*)$/.exec(num);
  if (!m) return `${num}-2`;
  return `${m[1]}${String(+m[2] + 1).padStart(m[2].length, "0")}${m[3]}`;
}

export const CURRENCIES = (() => {
  try {
    return (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf?.("currency") ?? [];
  } catch {
    return [];
  }
})();
export const COMMON_CURRENCIES = ["USD", "EUR", "GBP", "INR", "CAD", "AUD", "JPY", "CNY", "CHF", "SEK", "NOK", "DKK", "PLN", "BRL", "MXN", "ZAR", "SGD", "HKD", "NZD", "AED", "SAR", "KRW", "TRY", "IDR", "PHP", "THB", "MYR", "NGN", "KES", "EGP"];

/* ------------------------------------------------------------------ */
/* PDF                                                                 */
/* ------------------------------------------------------------------ */

const PAGE = { A4: [595.28, 841.89], Letter: [612, 792] } as const;

function hex(h: string) {
  const v = parseInt(h.replace("#", ""), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255] as const;
}

export async function invoicePdf(d: InvDoc): Promise<{ bytes: Uint8Array; replaced: number }> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  const reg = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let replaced = 0;
  // make any string safe for WinAnsi; count replacements so the UI can warn
  const safe = (s: string) =>
    [...(s ?? "")]
      .map((ch) => {
        if (ch === "\n") return ch;
        try {
          reg.encodeText(ch);
          return ch;
        } catch {
          const base = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
          try {
            if (base && base !== ch) {
              reg.encodeText(base);
              return base;
            }
          } catch {
            /* fall through */
          }
          replaced++;
          return "?";
        }
      })
      .join("");
  // currency: symbol if encodable, else ISO code
  let display: "symbol" | "code" = "symbol";
  try {
    reg.encodeText(money(1234.5, d));
  } catch {
    display = "code";
  }
  const M = (v: number) => money(v, d, display);

  const [PW, PH] = PAGE[d.page];
  const mx = 48;
  const accent = rgb(...hex(d.accent));
  const ink = rgb(0.09, 0.09, 0.1);
  const dim = rgb(0.42, 0.42, 0.44);
  const line = rgb(0.86, 0.86, 0.86);
  const L = KIND_LABEL[d.kind];
  const t = totals(d);

  let page = doc.addPage([PW, PH]);
  let y = PH - mx;
  const text = (s: string, x: number, yy: number, o: { size?: number; font?: typeof reg; color?: ReturnType<typeof rgb>; align?: "left" | "right" | "center"; maxW?: number } = {}) => {
    const size = o.size ?? 10;
    const f = o.font ?? reg;
    const str = safe(s);
    const w = f.widthOfTextAtSize(str, size);
    const xx = o.align === "right" ? x - w : o.align === "center" ? x - w / 2 : x;
    page.drawText(str, { x: xx, y: yy, size, font: f, color: o.color ?? ink });
    return w;
  };
  const wrap = (s: string, maxW: number, size: number, f = reg) => {
    const out: string[] = [];
    for (const para of safe(s).split("\n")) {
      let cur = "";
      for (const word of para.split(" ")) {
        const tryS = cur ? `${cur} ${word}` : word;
        if (f.widthOfTextAtSize(tryS, size) > maxW && cur) {
          out.push(cur);
          cur = word;
        } else cur = tryS;
      }
      out.push(cur);
    }
    return out;
  };

  // --- header band
  if (d.template === "bold") {
    page.drawRectangle({ x: 0, y: PH - 118, width: PW, height: 118, color: accent });
  }
  const onBand = d.template === "bold";
  const white = rgb(1, 1, 1);
  let logoH = 0;
  if (d.from.logo) {
    try {
      const bytes = new Uint8Array(await (await fetch(d.from.logo)).arrayBuffer());
      const img = /^data:image\/jpe?g/.test(d.from.logo) ? await doc.embedJpg(bytes) : await doc.embedPng(bytes);
      const sc = Math.min(150 / img.width, 54 / img.height);
      logoH = img.height * sc;
      page.drawImage(img, { x: mx, y: y - logoH + 6, width: img.width * sc, height: logoH });
    } catch {
      /* bad logo: skip */
    }
  }
  if (!logoH) text(d.from.name || " ", mx, y - 14, { size: 16, font: bold, color: onBand ? white : ink });
  text(L.title.toUpperCase(), PW - mx, y - 16, { size: d.template === "minimal" ? 18 : 24, font: bold, color: onBand ? white : d.template === "minimal" ? ink : accent, align: "right" });
  text(d.number, PW - mx, y - 32, { size: 10, color: onBand ? white : dim, align: "right" });
  y -= Math.max(logoH, 40) + (onBand ? 46 : 26);

  // --- meta + parties
  const colW = (PW - mx * 2) / 3;
  const block = (label: string, lines: string[], x: number, yy: number) => {
    text(label.toUpperCase(), x, yy, { size: 7.5, font: bold, color: accent });
    let k = yy - 14;
    lines.filter(Boolean).forEach((l, i) => {
      for (const w of wrap(l, colW - 12, 9.5)) {
        text(w, x, k, { size: 9.5, font: i === 0 ? bold : reg });
        k -= 12.5;
      }
    });
    return k;
  };
  const fromLines = [d.from.name, ...d.from.address.split("\n"), d.from.email, d.from.phone, d.from.taxId ? `Tax ID: ${d.from.taxId}` : ""];
  const toLines = [d.to.name, ...d.to.address.split("\n"), d.to.email];
  const meta: [string, string][] = [
    [L.num, d.number],
    ["Date", fmtDate(d.issued, d.locale)],
    ...(L.due && d.due ? ([[L.due, fmtDate(d.due, d.locale)]] as [string, string][]) : []),
    ...(d.po ? ([["PO / Ref.", d.po]] as [string, string][]) : []),
  ];
  const y1 = block("From", fromLines, mx, y);
  const y2 = block(L.to, toLines, mx + colW, y);
  let y3 = y;
  text("DETAILS", mx + colW * 2, y3, { size: 7.5, font: bold, color: accent });
  y3 -= 14;
  for (const [k, v] of meta) {
    text(k, mx + colW * 2, y3, { size: 9, color: dim });
    text(v, PW - mx, y3, { size: 9.5, font: bold, align: "right" });
    y3 -= 13;
  }
  let y4 = y3;
  if (d.shipTo.trim()) y4 = block("Ship to", d.shipTo.split("\n"), mx + colW * 2, y3 - 8);
  y = Math.min(y1, y2, y3, y4) - 18;

  // --- items table
  const cols = { desc: mx, qty: PW - mx - 250, price: PW - mx - 175, tax: PW - mx - 95, amt: PW - mx };
  const anyTax = d.items.some((i) => i.tax);
  const descW = (anyTax ? cols.qty : cols.price - 20) - mx - 16;
  const head = () => {
    if (d.template === "clean") page.drawRectangle({ x: mx - 8, y: y - 6, width: PW - mx * 2 + 16, height: 22, color: rgb(...hex(d.accent)), opacity: 0.08 });
    text("DESCRIPTION", cols.desc, y, { size: 7.5, font: bold, color: dim });
    text("QTY", anyTax ? cols.qty : cols.price - 20, y, { size: 7.5, font: bold, color: dim, align: "right" });
    text("PRICE", anyTax ? cols.price + 30 : cols.tax, y, { size: 7.5, font: bold, color: dim, align: "right" });
    if (anyTax) text("TAX", cols.tax, y, { size: 7.5, font: bold, color: dim, align: "right" });
    text("AMOUNT", cols.amt, y, { size: 7.5, font: bold, color: dim, align: "right" });
    y -= 12;
    page.drawLine({ start: { x: mx, y }, end: { x: PW - mx, y }, thickness: d.template === "minimal" ? 0.6 : 1.2, color: d.template === "minimal" ? line : accent });
    y -= 16;
  };
  const newPage = () => {
    page = doc.addPage([PW, PH]);
    y = PH - mx;
    text(`${L.title} ${d.number} (continued)`, mx, y, { size: 9, color: dim });
    y -= 26;
    head();
  };
  head();
  for (const l of t.lines) {
    const dl = wrap(l.desc || " ", descW, 10);
    const rowH = dl.length * 13 + 8;
    if (y - rowH < mx + 40) newPage();
    dl.forEach((w, i) => text(w, cols.desc, y - i * 13, { size: 10 }));
    text(String(+l.qty), anyTax ? cols.qty : cols.price - 20, y, { size: 10, align: "right" });
    text(M(+l.price || 0), anyTax ? cols.price + 30 : cols.tax, y, { size: 10, align: "right" });
    if (anyTax) text(l.tax ? `${l.tax}%` : "-", cols.tax, y, { size: 10, align: "right", color: dim });
    text(M(l.amount), cols.amt, y, { size: 10, font: bold, align: "right" });
    y -= rowH - 8;
    page.drawLine({ start: { x: mx, y: y + 2 }, end: { x: PW - mx, y: y + 2 }, thickness: 0.5, color: line });
    y -= 14;
  }

  // --- totals
  const rows: [string, string, boolean?][] = [["Subtotal", M(t.subtotal)]];
  if (t.discount) rows.push([d.discountType === "pct" ? `Discount (${d.discount}%)` : "Discount", `-${M(t.discount)}`]);
  for (const [rate, v] of t.taxes) rows.push([`Tax ${rate}%`, M(v)]);
  if (+d.shipping) rows.push(["Shipping", M(+d.shipping)]);
  rows.push(["Total", M(t.total), true]);
  if (+d.paid) {
    rows.push(["Paid", `-${M(+d.paid)}`]);
    rows.push([d.kind === "receipt" ? "Balance" : "Balance due", M(t.balance), true]);
  }
  const need = rows.length * 18 + 30;
  if (y - need < mx + 20) newPage();
  const tx = PW - mx - 220;
  y -= 4;
  for (const [k, v, strong] of rows) {
    if (strong) {
      page.drawRectangle({ x: tx - 10, y: y - 7, width: PW - mx - tx + 10 + 8, height: 24, color: d.template === "minimal" ? rgb(0.95, 0.95, 0.95) : accent });
      const c = d.template === "minimal" ? ink : white;
      text(k, tx, y, { size: 11, font: bold, color: c });
      text(v, PW - mx, y, { size: 12, font: bold, color: c, align: "right" });
      y -= 28;
    } else {
      text(k, tx, y, { size: 10, color: dim });
      text(v, PW - mx, y, { size: 10, align: "right" });
      y -= 18;
    }
  }

  // --- notes + payment
  y -= 10;
  const foot = (label: string, body: string) => {
    if (!body.trim()) return;
    const lines = wrap(body, PW - mx * 2, 9.5);
    if (y - (lines.length * 12.5 + 20) < mx) {
      page = doc.addPage([PW, PH]);
      y = PH - mx;
    }
    text(label.toUpperCase(), mx, y, { size: 7.5, font: bold, color: accent });
    y -= 14;
    for (const l of lines) {
      text(l, mx, y, { size: 9.5, color: rgb(0.25, 0.25, 0.27) });
      y -= 12.5;
    }
    y -= 10;
  };
  foot(d.kind === "receipt" ? "Payment received" : "Payment details", d.kind === "quote" || d.kind === "po" ? "" : d.payment);
  foot("Notes", d.notes);

  // page numbers
  const pages = doc.getPages();
  pages.forEach((p, i) => {
    if (pages.length > 1) p.drawText(`Page ${i + 1} of ${pages.length}`, { x: PW - mx - reg.widthOfTextAtSize(`Page ${i + 1} of ${pages.length}`, 8), y: 24, size: 8, font: reg, color: dim });
  });
  doc.setTitle(`${L.title} ${d.number}`);
  doc.setAuthor(safe(d.from.name));
  doc.setProducer("UNFCK (unfck.site)");
  doc.setCreator("UNFCK Invoice Generator");
  return { bytes: await doc.save(), replaced };
}

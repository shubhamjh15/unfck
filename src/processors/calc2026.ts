/**
 * Calculators added from the Dec 2026 growth plan. Fee rules checked on 2026-12-17:
 * - Etsy (US): $0.20 listing fee per item; 6.5% transaction fee on item price + shipping + gift wrap (not sales tax);
 *   payment processing 3% + $0.25 per order for US Etsy Payments accounts (help.etsy.com, etsy.com/legal/fees).
 * - Twitch: Partners and Affiliates receive $0.01 per Bit cheered in chat; Bits used in Extensions pay the
 *   creator 80% of a cent (help.twitch.tv).
 * - Amazon: referral fee is a category percentage with a $0.30 minimum per item on most categories
 *   (sell.amazon.com/pricing); FBA fulfilment fees depend on size tier and change yearly, so the user enters theirs.
 */
import { ToolError, type EngineModule, type ToolOutput } from "@/registry/types";
import { num, f } from "./calc";

type V = Record<string, unknown>;
const S = (label: string, value: string) => ({ label, value });
const usd = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pc = (n: number) => `${f(n, 1)}%`;
const out = (stats: { label: string; value: string }[], notes: string[] = [], extra: Partial<ToolOutput> = {}): ToolOutput => ({ stats, notes, ...extra });

export const CALC_2026: EngineModule = {
  "etsy-fee-calculator": ({ values: v = {} }) => {
    const price = num(v, "price", "Item price", { min: 0 });
    const ship = num(v, "shipping", "Shipping you charge", { min: 0, optional: true });
    const qty = num(v, "quantity", "Quantity", { min: 1 });
    if (!Number.isSafeInteger(qty)) throw new ToolError("Enter a whole number of items.");
    const cost = num(v, "cost", "Your cost per item", { min: 0, optional: true });
    const shipCost = num(v, "shipCost", "Your shipping cost", { min: 0, optional: true });
    const ads = num(v, "offsiteAds", "Offsite Ads fee %", { min: 0, optional: true });
    const revenue = price * qty + ship;
    const listing = 0.2 * qty;
    const transaction = revenue * 0.065;
    const processing = revenue * 0.03 + 0.25;
    const offsite = (revenue * ads) / 100;
    const fees = listing + transaction + processing + offsite;
    const profit = revenue - fees - cost * qty - shipCost;
    return out(
      [S("Profit", usd(profit)), S("Total Etsy fees", usd(fees)), S("Fees as % of sale", pc(revenue ? (fees / revenue) * 100 : 0)), S("Listing fee", usd(listing)), S("Transaction fee (6.5%)", usd(transaction)), S("Payment processing (3% + $0.25)", usd(processing)), ...(ads ? [S(`Offsite Ads (${f(ads, 1)}%)`, usd(offsite))] : []), S("You receive before costs", usd(revenue - fees))],
      ["US Etsy fees: $0.20 listing fee per item, 6.5% of item price plus shipping and gift wrap, and payment processing of 3% + $0.25 per order. Sales tax isn't included. Sellers outside the US pay different processing rates."],
      { table: { columns: ["Line", "Amount"], rows: [["Order total (items + shipping)", usd(revenue)], ["Etsy fees", `−${usd(fees)}`], ["Your item costs", `−${usd(cost * qty)}`], ["Your shipping cost", `−${usd(shipCost)}`], ["Profit", usd(profit)]] } },
    );
  },
  "amazon-fba-calculator": ({ values: v = {} }) => {
    const price = num(v, "price", "Selling price", { min: 0, allowZero: false });
    const pct = num(v, "referral", "Referral fee %", { min: 0 });
    const fba = num(v, "fbaFee", "FBA fulfilment fee", { min: 0, optional: true });
    const cost = num(v, "cost", "Product cost", { min: 0, optional: true });
    const inbound = num(v, "inbound", "Shipping to Amazon per unit", { min: 0, optional: true });
    const storage = num(v, "storage", "Storage per unit", { min: 0, optional: true });
    if (pct >= 100) throw new ToolError("Enter a referral rate below 100% to calculate break-even.");
    const minimum = num({minimum: v.minimum ?? 0.30}, "minimum", "Minimum referral fee", { min: 0 });
    const referral = Math.max((price * pct) / 100, minimum);
    const fees = referral + fba + storage;
    const profit = price - fees - cost - inbound;
    const invested = cost + inbound;
    const fixed = invested + fba + storage;
    // Cover both the fee floor and the percentage. Round up to a whole cent.
    const threshold = Math.max(fixed + minimum, fixed / (1 - pct / 100));
    const breakEven = Math.ceil(Number((threshold * 100).toFixed(8))) / 100;
    return out(
      [S("Profit per unit", usd(profit)), S("Margin", pc((profit / price) * 100)), S("ROI on product and inbound cost", invested ? pc((profit / invested) * 100) : "—"), S("Referral fee", usd(referral)), S("Amazon fees total", usd(fees)), S("Break-even price", usd(breakEven))],
      [`This estimate uses the higher of ${f(pct, 3)}% of the price or ${usd(minimum)} per item. Check the rate, minimum and fulfilment fee for your product. Break-even rounds up to a whole cent.`],
    );
  },
  "twitch-bits-calculator": ({ values: v = {} }) => {
    const bits = num(v, "bits", "Bits", { min: 0 });
    if (!Number.isSafeInteger(bits)) throw new ToolError("Enter a whole number of Bits.");
    const where = String(v.where ?? "chat");
    const rate = where === "extensions" ? 0.008 : 0.01;
    const earned = bits * rate;
    return out(
      [S("Streamer earns", usd(earned)), S("Rate", where === "extensions" ? "$0.008 per Bit (80% of a cent)" : "$0.01 per Bit"), S("100 Bits", usd(100 * rate)), S("1,000 Bits", usd(1000 * rate)), S("10,000 Bits", usd(10000 * rate))],
      ["Twitch Partners and Affiliates receive one cent per Bit cheered in chat; in Extensions the creator gets 80% of a cent and the developer 20%. Viewers pay more than a cent per Bit when buying them, so what a viewer spends is not what the streamer receives."],
    );
  },
  "roof-pitch-calculator": ({ values: v = {} }) => {
    const mode = String(v.mode ?? "rise");
    let rise: number, run: number;
    if (mode === "angle") {
      const deg = num(v, "angle", "Angle (degrees)", { min: 0 });
      if (deg >= 90) throw new ToolError("The angle must be under 90 degrees.");
      run = 12;
      rise = Math.tan((deg * Math.PI) / 180) * 12;
    } else {
      rise = num(v, "rise", "Rise", { min: 0 });
      run = num(v, "run", "Run", { min: 0, allowZero: false });
    }
    const per12 = (rise / run) * 12;
    const deg = (Math.atan(rise / run) * 180) / Math.PI;
    const mult = Math.sqrt(1 + (rise / run) ** 2);
    const width = num(v, "span", "Run of one roof side (optional)", { min: 0, optional: true });
    return out(
      [S("Pitch", `${f(per12, 2)}/12`), S("Angle", `${f(deg, 2)}°`), S("Slope", pc((rise / run) * 100)), S("Rafter multiplier", f(mult, 4)), ...(width ? [S("Rafter length for that run", f(width * mult, 2))] : [])],
      ["Pitch is the rise in inches for every 12 inches of horizontal run. Multiply a roof side's horizontal run by the rafter multiplier to get the sloped length (before overhang)."],
    );
  },
  "budget-template": async ({ values: v = {} }) => {
    const income = num(v, "income", "Monthly take-home income", { min: 0, allowZero: false });
    const split = String(v.split ?? "50-30-20").split("-").map(Number);
    const [needs, wants, save] = split.length === 3 ? split : [50, 30, 20];
    const rows: [string, string, number][] = [
      ["Needs", "Rent or mortgage", 0.5], ["Needs", "Utilities", 0.1], ["Needs", "Groceries", 0.2], ["Needs", "Transport", 0.12], ["Needs", "Insurance and minimum debt payments", 0.08],
      ["Wants", "Eating out", 0.3], ["Wants", "Shopping", 0.25], ["Wants", "Subscriptions", 0.1], ["Wants", "Travel and fun", 0.35],
      ["Savings", "Emergency fund", 0.4], ["Savings", "Retirement", 0.4], ["Savings", "Extra debt payments", 0.2],
    ];
    const share: Record<string, number> = { Needs: needs, Wants: wants, Savings: save };
    const XLSX = await import("xlsx");
    const sheet: (string | number | null)[][] = [["Budget template", null, null, null], ["Monthly take-home income", null, income, null], [], ["Group", "Category", "Planned", "Actual"]];
    const table: (string | number)[][] = [];
    for (const [g, c, w] of rows) {
      const planned = Math.round(((income * share[g]) / 100) * w * 100) / 100;
      sheet.push([g, c, planned, null]);
      table.push([g, c, f(planned, 2)]);
    }
    const first = 5, last = 4 + rows.length;
    sheet.push([], ["Total", null, null, null]);
    const ws = XLSX.utils.aoa_to_sheet(sheet);
    ws[`C${last + 2}`] = { t: "n", f: `SUM(C${first}:C${last})` };
    ws[`D${last + 2}`] = { t: "n", f: `SUM(D${first}:D${last})` };
    ws[`E4`] = { t: "s", v: "Difference" };
    for (let r = first; r <= last; r++) ws[`E${r}`] = { t: "n", f: `IF(D${r}="","",C${r}-D${r})` };
    ws["!ref"] = `A1:E${last + 2}`;
    ws["!cols"] = [{ wch: 10 }, { wch: 36 }, { wch: 12 }, { wch: 12 }, { wch: 12 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Budget");
    const buf = XLSX.write(wb, { type: "array", bookType: "xlsx" });
    const csv = [["Group", "Category", "Planned", "Actual"], ...rows.map(([g, c, w]) => [g, c, (Math.round(((income * share[g]) / 100) * w * 100) / 100).toFixed(2), ""])].map((r) => r.join(",")).join("\n");
    return out(
      [S("Needs", `${needs}% · ${f((income * needs) / 100, 2)}`), S("Wants", `${wants}% · ${f((income * wants) / 100, 2)}`), S("Savings", `${save}% · ${f((income * save) / 100, 2)}`)],
      ["The Excel file has a Planned and an Actual column, with differences and totals that update as you type. The category split inside each group is a starting point; change it to fit your life."],
      { table: { columns: ["Group", "Category", "Planned"], rows: table }, files: [{ name: "budget-template.xlsx", blob: new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }) }, { name: "budget-template.csv", blob: new Blob([csv], { type: "text/csv" }) }] },
    );
  },
};

import { movingDefault } from "@/runtime/moving";
import { ToolError, type EngineModule, type ToolOutput } from "@/registry/types";
import { parseNumber } from "@/runtime/number";
import { CALC_2026 } from "./calc2026";

/* ---------- helpers ---------- */
type V = Record<string, unknown>;
export const num = (v: V, k: string, label = k, opts: { min?: number; allowZero?: boolean; optional?: boolean } = {}): number => {
  const raw = v[k];
  if ((raw === "" || raw === undefined || raw === null) && opts.optional) return 0;
  const n = parseNumber(raw);
  if (raw === "" || raw === undefined || raw === null || !Number.isFinite(n)) throw new ToolError(`Enter a number for \u201c${label}\u201d.`);
  if (opts.min !== undefined && n < opts.min) throw new ToolError(`\u201c${label}\u201d must be at least ${opts.min}.`);
  if (opts.allowZero === false && n === 0) throw new ToolError(`\u201c${label}\u201d can't be zero.`);
  return n;
};
export const f = (n: number, d = 2) => {
  if (!Number.isFinite(n)) return "\u2014";
  const r = Number(n.toFixed(d));
  return r.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: d });
};
/** Rupee amounts use Indian lakh/crore grouping (25,00,000.00); everything else uses 2,500,000.00. */
const money = (n: number, sym = "") => `${n < 0 ? "\u2212" : ""}${sym}${Math.abs(n).toLocaleString(sym === "\u20b9" ? "en-IN" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pct = (n: number, d = 2) => `${f(n, d)}%`;
const S = (label: string, value: string) => ({ label, value });
const out = (stats: { label: string; value: string }[], notes: string[] = [], extra: Partial<ToolOutput> = {}): ToolOutput => ({ stats, notes, ...extra });
const cur = (v: V) => String(v.currency ?? "");

function emi(P: number, annualRate: number, months: number) {
  const r = annualRate / 12 / 100;
  if (r === 0) return P / months;
  return (P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}
function schedule(P: number, annualRate: number, months: number, pay: number, yearly = true) {
  const r = annualRate / 12 / 100;
  let bal = P;
  const rows: (string | number)[][] = [];
  let yi = 0, yp = 0;
  for (let m = 1; m <= months && bal > 0.005; m++) {
    const interest = bal * r;
    const principal = Math.min(pay - interest, bal);
    bal -= principal;
    yi += interest;
    yp += principal;
    if (!yearly) rows.push([m, money(principal + interest), money(principal), money(interest), money(Math.max(0, bal))]);
    else if (m % 12 === 0 || m === months || bal <= 0.005) {
      rows.push([Math.ceil(m / 12), money(yp + yi), money(yp), money(yi), money(Math.max(0, bal))]);
      yi = yp = 0;
    }
  }
  return rows;
}
const tenureMonths = (v: V) => {
  const t = num(v, "tenure", "Tenure", { min: 0, allowZero: false });
  return Math.round(v.tenureUnit === "months" ? t : t * 12);
};
const FREQ: Record<string, number> = { yearly: 1, "half-yearly": 2, quarterly: 4, monthly: 12, daily: 365 };

function addDaysISO(iso: string, days: number) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}
const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/* ---------- processors ---------- */
export const processors: EngineModule = {
  "percentage-calculator": ({ values: v = {} }) => {
    const mode = String(v.mode || "of");
    const a = num(v, "a", "First value");
    const b = num(v, "b", "Second value");
    if (mode === "of") return out([S(`${f(a, 6)}% of ${f(b, 6)}`, f((a / 100) * b, 6))], ["Formula: (X \u00f7 100) \u00d7 Y"]);
    if (mode === "is-what") {
      if (b === 0) throw new ToolError("The second value can't be zero.");
      return out([S(`${f(a, 6)} is what % of ${f(b, 6)}`, pct((a / b) * 100, 4))], ["Formula: (X \u00f7 Y) \u00d7 100"]);
    }
    if (a === 0) throw new ToolError("The starting value can't be zero for a percentage change.");
    const ch = ((b - a) / Math.abs(a)) * 100;
    return out([S(`Change from ${f(a, 6)} to ${f(b, 6)}`, `${ch >= 0 ? "+" : ""}${pct(ch, 4)}`)], ["Formula: (new \u2212 old) \u00f7 |old| \u00d7 100"]);
  },
  "percentage-increase-calculator": ({ values: v = {} }) => {
    const a = num(v, "from", "Original value");
    const p = num(v, "percent", "Increase %");
    const r = a * (1 + p / 100);
    return out([S("New value", f(r, 6)), S("Amount added", f(r - a, 6))], ["Formula: original \u00d7 (1 + % \u00f7 100)"]);
  },
  "percentage-decrease-calculator": ({ values: v = {} }) => {
    const a = num(v, "from", "Original value");
    const p = num(v, "percent", "Decrease %");
    const r = a * (1 - p / 100);
    return out([S("New value", f(r, 6)), S("Amount removed", f(a - r, 6))], ["Formula: original \u00d7 (1 \u2212 % \u00f7 100)"]);
  },
  "percentage-difference-calculator": ({ values: v = {} }) => {
    const a = num(v, "a", "Value A");
    const b = num(v, "b", "Value B");
    const avg = (Math.abs(a) + Math.abs(b)) / 2;
    if (avg === 0) throw new ToolError("Both values are zero, so there's no difference to measure.");
    return out([S("Percentage difference", pct((Math.abs(a - b) / avg) * 100, 4)), S("Absolute difference", f(Math.abs(a - b), 6))], ["Formula: |A \u2212 B| \u00f7 ((|A| + |B|) \u00f7 2) \u00d7 100. Use \u201cpercentage change\u201d when one value is the starting point."]);
  },
  "discount-calculator": ({ values: v = {} }) => {
    const price = num(v, "price", "Original price", { min: 0 });
    const d = num(v, "discount", "Discount %", { min: 0 });
    const extra = num(v, "extra", "Extra discount %", { min: 0, optional: true });
    const after1 = price * (1 - d / 100);
    const final = after1 * (1 - extra / 100);
    return out([S("Final price", money(final, cur(v))), S("You save", money(price - final, cur(v))), S("Effective discount", pct(price ? ((price - final) / price) * 100 : 0))], extra ? ["Stacked discounts multiply: 20% then 10% off is 28% off, not 30%."] : []);
  },
  "sales-tax-calculator": ({ values: v = {} }) => {
    const amount = num(v, "amount", "Amount", { min: 0 });
    const rate = num(v, "rate", "Tax rate %", { min: 0 });
    if (v.mode === "remove") {
      const net = amount / (1 + rate / 100);
      return out([S("Price before tax", money(net, cur(v))), S("Tax included", money(amount - net, cur(v)))], ["Formula: gross \u00f7 (1 + rate \u00f7 100)"]);
    }
    return out([S("Total with tax", money(amount * (1 + rate / 100), cur(v))), S("Tax", money((amount * rate) / 100, cur(v)))]);
  },
  "gst-calculator": ({ values: v = {} }) => {
    const amount = num(v, "amount", "Amount", { min: 0 });
    const rate = num(v, "rate", "GST rate %", { min: 0 });
    const inclusive = v.mode === "remove";
    const net = inclusive ? amount / (1 + rate / 100) : amount;
    const gst = net * (rate / 100);
    const stats = [S(inclusive ? "Price excluding GST" : "Price including GST", money(inclusive ? net : net + gst, cur(v))), S("GST amount", money(gst, cur(v)))];
    if (v.split !== false) stats.push(S(`CGST (${f(rate / 2)}%)`, money(gst / 2, cur(v))), S(`SGST/UTGST (${f(rate / 2)}%)`, money(gst / 2, cur(v))), S(`or IGST (${f(rate)}%) for inter-state`, money(gst, cur(v))));
    return out(stats, ["Intra-state supplies split GST equally into CGST + SGST; inter-state supplies use IGST. Check the current rate for your goods or service."]);
  },
  "reverse-gst-calculator": ({ values: v = {} }) => {
    const amount = num(v, "amount", "GST-inclusive amount", { min: 0 });
    const rate = num(v, "rate", "GST rate %", { min: 0 });
    const net = amount / (1 + rate / 100);
    return out([S("Price excluding GST", money(net, cur(v))), S("GST included", money(amount - net, cur(v)))], ["Formula: inclusive \u00f7 (1 + rate \u00f7 100). Note: removing 18% isn't the same as subtracting 18%."]);
  },
  "vat-calculator": ({ values: v = {} }) => {
    const amount = num(v, "amount", "Amount", { min: 0 });
    const rate = num(v, "rate", "VAT rate %", { min: 0 });
    if (v.mode === "remove") {
      const net = amount / (1 + rate / 100);
      return out([S("Net (excl. VAT)", money(net, cur(v))), S("VAT", money(amount - net, cur(v)))]);
    }
    return out([S("Gross (incl. VAT)", money(amount * (1 + rate / 100), cur(v))), S("VAT", money((amount * rate) / 100, cur(v)))]);
  },
  "tip-calculator": ({ values: v = {} }) => {
    const bill = num(v, "bill", "Bill", { min: 0 });
    const tip = num(v, "tip", "Tip %", { min: 0 });
    const people = Math.max(1, Math.round(num(v, "people", "People", { min: 1 })));
    const t = (bill * tip) / 100;
    return out([S("Tip", money(t, cur(v))), S("Total", money(bill + t, cur(v))), S("Per person", money((bill + t) / people, cur(v))), S("Tip per person", money(t / people, cur(v)))]);
  },
  "split-bill-calculator": ({ values: v = {} }) => {
    const bill = num(v, "bill", "Bill total", { min: 0 });
    const people = Math.max(1, Math.round(num(v, "people", "People", { min: 1 })));
    const tip = num(v, "tip", "Tip %", { min: 0, optional: true });
    const tax = num(v, "tax", "Tax %", { min: 0, optional: true });
    const total = bill * (1 + tax / 100) * (1 + tip / 100);
    const each = Math.ceil((total / people) * 100) / 100;
    return out([S("Each person pays", money(each, cur(v))), S("Total", money(total, cur(v))), S("Rounding surplus", money(each * people - total, cur(v)))], ["Shares are rounded up to the cent so the bill is always covered."]);
  },
  "profit-calculator": ({ values: v = {} }) => {
    const cost = num(v, "cost", "Cost", { min: 0 });
    const revenue = num(v, "revenue", "Selling price", { min: 0 });
    const p = revenue - cost;
    return out([S(p >= 0 ? "Profit" : "Loss", money(Math.abs(p), cur(v))), S("Margin (of price)", revenue ? pct((p / revenue) * 100) : "\u2014"), S("Markup (on cost)", cost ? pct((p / cost) * 100) : "\u2014")]);
  },
  "profit-margin-calculator": ({ values: v = {} }) => {
    const cost = num(v, "cost", "Cost", { min: 0 });
    const margin = num(v, "margin", "Target margin %");
    if (margin >= 100) throw new ToolError("A margin must be below 100% (100% would mean the item cost nothing).");
    const price = cost / (1 - margin / 100);
    return out([S("Selling price", money(price, cur(v))), S("Profit per unit", money(price - cost, cur(v))), S("Equivalent markup", pct(cost ? ((price - cost) / cost) * 100 : 0))], ["Margin is profit \u00f7 price; markup is profit \u00f7 cost. A 50% margin is a 100% markup."]);
  },
  "markup-calculator": ({ values: v = {} }) => {
    const cost = num(v, "cost", "Cost", { min: 0 });
    const markup = num(v, "markup", "Markup %");
    const price = cost * (1 + markup / 100);
    return out([S("Selling price", money(price, cur(v))), S("Profit per unit", money(price - cost, cur(v))), S("Equivalent margin", pct(price ? ((price - cost) / price) * 100 : 0))]);
  },
  "break-even-calculator": ({ values: v = {} }) => {
    const fixed = num(v, "fixed", "Fixed costs", { min: 0 });
    const price = num(v, "price", "Price per unit", { min: 0 });
    const variable = num(v, "variable", "Variable cost per unit", { min: 0 });
    const contrib = price - variable;
    if (contrib <= 0) throw new ToolError("The price must be higher than the variable cost per unit, or you never break even.");
    const units = fixed / contrib;
    return out([S("Break-even units", f(Math.ceil(units), 0)), S("Break-even revenue", money(Math.ceil(units) * price, cur(v))), S("Contribution per unit", money(contrib, cur(v))), S("Contribution margin", pct((contrib / price) * 100))], ["Formula: fixed costs \u00f7 (price \u2212 variable cost)"]);
  },
  "simple-interest-calculator": ({ values: v = {} }) => {
    const P = num(v, "principal", "Principal", { min: 0 });
    const r = num(v, "rate", "Annual rate %", { min: 0 });
    const t = num(v, "years", "Years", { min: 0 });
    const I = (P * r * t) / 100;
    return out([S("Interest", money(I, cur(v))), S("Total amount", money(P + I, cur(v)))], ["Formula: I = P \u00d7 r \u00d7 t \u00f7 100"]);
  },
  "compound-interest-calculator": ({ values: v = {} }) => {
    const P = num(v, "principal", "Initial amount", { min: 0 });
    const r = num(v, "rate", "Annual rate %") / 100;
    const t = num(v, "years", "Years", { min: 0 });
    const n = FREQ[String(v.frequency || "yearly")] ?? 1;
    const c = num(v, "contribution", "Monthly contribution", { optional: true, min: 0 });
    const base = P * Math.pow(1 + r / n, n * t);
    // monthly contributions at month end, compounded at the chosen frequency via the effective monthly rate
    const rm = Math.pow(1 + r / n, n / 12) - 1;
    const months = Math.round(t * 12);
    const fv = rm === 0 ? c * months : c * ((Math.pow(1 + rm, months) - 1) / rm);
    const total = base + fv;
    const invested = P + c * months;
    const rows: (string | number)[][] = [];
    for (let y = 1; y <= Math.min(Math.ceil(t), 60); y++) {
      const b = P * Math.pow(1 + r / n, n * y);
      const m = y * 12;
      const cv = rm === 0 ? c * m : c * ((Math.pow(1 + rm, m) - 1) / rm);
      rows.push([y, money(P + c * m), money(b + cv)]);
    }
    return out([S("Future value", money(total, cur(v))), S("Total invested", money(invested, cur(v))), S("Interest earned", money(total - invested, cur(v))), S("Effective annual rate", pct((Math.pow(1 + r / n, n) - 1) * 100, 3))], ["Formula: A = P(1 + r/n)^(nt), plus monthly contributions made at the end of each month."], { table: { columns: ["Year", "Invested", "Balance"], rows } });
  },
  "emi-calculator": ({ values: v = {} }) => {
    const P = num(v, "principal", "Loan amount", { min: 0, allowZero: false });
    const rate = num(v, "rate", "Interest rate % p.a.", { min: 0 });
    const n = tenureMonths(v);
    const e = emi(P, rate, n);
    return out([S("Monthly EMI", money(e, cur(v))), S("Total interest", money(e * n - P, cur(v))), S("Total payment", money(e * n, cur(v))), S("Interest share", pct(((e * n - P) / (e * n)) * 100))], ["Formula: EMI = P\u00b7r\u00b7(1+r)^n \u00f7 ((1+r)^n \u2212 1), with r = monthly rate. Your lender may round or add fees."], { table: { columns: ["Year", "Paid", "Principal", "Interest", "Balance"], rows: schedule(P, rate, n, e) } });
  },
  "loan-calculator": ({ values: v = {} }) => {
    const P = num(v, "principal", "Loan amount", { min: 0, allowZero: false });
    const rate = num(v, "rate", "Interest rate % p.a.", { min: 0 });
    const n = tenureMonths(v);
    const e = emi(P, rate, n);
    return out([S("Monthly payment", money(e, cur(v))), S("Total interest", money(e * n - P, cur(v))), S("Total paid", money(e * n, cur(v))), S("Payments", f(n, 0))], ["Standard amortising loan with fixed monthly payments."], { table: { columns: ["Month", "Payment", "Principal", "Interest", "Balance"], rows: schedule(P, rate, n, e, false) } });
  },
  "mortgage-calculator": ({ values: v = {} }) => {
    const price = num(v, "price", "Home price", { min: 0, allowZero: false });
    const down = num(v, "down", "Down payment", { min: 0, optional: true });
    const downPct = v.downUnit === "percent" ? down : (down / price) * 100;
    const P = price * (1 - downPct / 100);
    if (P <= 0) throw new ToolError("The down payment covers the whole price; there's nothing to borrow.");
    const rate = num(v, "rate", "Interest rate %", { min: 0 });
    const n = tenureMonths(v);
    const e = emi(P, rate, n);
    const tax = num(v, "tax", "Property tax per year", { min: 0, optional: true }) / 12;
    const ins = num(v, "insurance", "Insurance per year", { min: 0, optional: true }) / 12;
    return out([S("Monthly payment (principal + interest)", money(e, cur(v))), S("Monthly total incl. tax & insurance", money(e + tax + ins, cur(v))), S("Loan amount", money(P, cur(v))), S("Down payment", `${money(price - P, cur(v))} (${pct(downPct)})`), S("Total interest", money(e * n - P, cur(v)))], ["Excludes PMI, HOA fees and closing costs."], { table: { columns: ["Year", "Paid", "Principal", "Interest", "Balance"], rows: schedule(P, rate, n, e) } });
  },
  "loan-payoff-calculator": ({ values: v = {} }) => {
    const P = num(v, "balance", "Balance", { min: 0, allowZero: false });
    const rate = num(v, "rate", "Interest rate %", { min: 0 });
    const pay = num(v, "payment", "Monthly payment", { min: 0, allowZero: false });
    const r = rate / 12 / 100;
    if (pay <= P * r) throw new ToolError(`The payment must be more than the monthly interest (${money(P * r)}), or the balance never goes down.`);
    const n = r === 0 ? P / pay : -Math.log(1 - (r * P) / pay) / Math.log(1 + r);
    const months = Math.ceil(n);
    return out([S("Time to pay off", `${Math.floor(months / 12)} years ${months % 12} months`), S("Payments", f(months, 0)), S("Total interest", money(pay * n - P, cur(v)))], ["Assumes a fixed rate and the same payment every month."]);
  },
  "sip-calculator": ({ values: v = {} }) => {
    const m = num(v, "monthly", "Monthly investment", { min: 0 });
    const r = num(v, "rate", "Expected return % p.a.") / 100 / 12;
    const n = Math.round(num(v, "years", "Years", { min: 0 }) * 12);
    const step = num(v, "stepUp", "Annual step-up %", { min: 0, optional: true }) / 100;
    let bal = 0, invested = 0, inst = m;
    for (let k = 1; k <= n; k++) {
      bal = (bal + inst) * (1 + r);
      invested += inst;
      if (k % 12 === 0) inst *= 1 + step;
    }
    return out([S("Maturity value", money(bal, cur(v))), S("Total invested", money(invested, cur(v))), S("Estimated returns", money(bal - invested, cur(v)))], ["Assumes investments at the start of each month and a constant return. Market returns vary; this is not financial advice."]);
  },
  "fd-calculator": ({ values: v = {} }) => {
    const P = num(v, "principal", "Deposit", { min: 0 });
    const r = num(v, "rate", "Interest rate % p.a.") / 100;
    const t = num(v, "years", "Years", { min: 0 });
    const n = FREQ[String(v.frequency || "quarterly")] ?? 4;
    const A = P * Math.pow(1 + r / n, n * t);
    return out([S("Maturity amount", money(A, cur(v))), S("Interest earned", money(A - P, cur(v)))], ["Compounded at the chosen frequency (most Indian banks compound FDs quarterly). Tax on interest is not deducted."]);
  },
  "rd-calculator": ({ values: v = {} }) => {
    const m = num(v, "monthly", "Monthly deposit", { min: 0 });
    const r = num(v, "rate", "Interest rate % p.a.") / 100;
    const months = Math.round(num(v, "months", "Months", { min: 1 }));
    // quarterly compounding, each deposit compounds for its remaining time
    let A = 0;
    for (let k = 0; k < months; k++) A += m * Math.pow(1 + r / 4, ((months - k) / 12) * 4);
    return out([S("Maturity amount", money(A, cur(v))), S("Total deposited", money(m * months, cur(v))), S("Interest earned", money(A - m * months, cur(v)))], ["Uses quarterly compounding, the convention for recurring deposits in India."]);
  },
  "savings-goal-calculator": ({ values: v = {} }) => {
    const goal = num(v, "goal", "Goal", { min: 0 });
    const have = num(v, "current", "Saved so far", { min: 0, optional: true });
    const r = num(v, "rate", "Annual return %", { optional: true }) / 100 / 12;
    const n = Math.round(num(v, "years", "Years", { min: 0, allowZero: false }) * 12);
    const fvHave = have * Math.pow(1 + r, n);
    const need = Math.max(0, goal - fvHave);
    const pm = r === 0 ? need / n : (need * r) / (Math.pow(1 + r, n) - 1);
    return out([S("Save each month", money(pm, cur(v))), S("Your current savings will grow to", money(fvHave, cur(v))), S("Total you'll contribute", money(pm * n, cur(v)))]);
  },
  "credit-card-payoff-calculator": ({ values: v = {} }) => {
    const bal = num(v, "balance", "Balance", { min: 0, allowZero: false });
    const apr = num(v, "apr", "APR %", { min: 0 });
    const pay = num(v, "payment", "Monthly payment", { min: 0, allowZero: false });
    const r = apr / 100 / 12;
    let b = bal, months = 0, interest = 0;
    while (b > 0.005 && months < 1200) {
      const i = b * r;
      if (pay <= i) throw new ToolError(`At ${money(pay)} a month you only cover interest (${money(i)}). Pay more to reduce the balance.`);
      interest += i;
      b = b + i - pay;
      months++;
    }
    return out([S("Months to pay off", f(months, 0)), S("Total interest", money(interest, cur(v))), S("Total paid", money(bal + interest, cur(v)))], ["Assumes no new purchases and a fixed APR."]);
  },
  "cagr-calculator": ({ values: v = {} }) => {
    const a = num(v, "start", "Starting value", { allowZero: false });
    const b = num(v, "end", "Ending value");
    const t = num(v, "years", "Years", { allowZero: false });
    if (a < 0 || b < 0) throw new ToolError("CAGR needs positive start and end values.");
    return out([S("CAGR", pct((Math.pow(b / a, 1 / t) - 1) * 100, 3)), S("Total growth", pct((b / a - 1) * 100))], ["Formula: (end \u00f7 start)^(1 \u00f7 years) \u2212 1"]);
  },
  "roi-calculator": ({ values: v = {} }) => {
    const inv = num(v, "invested", "Amount invested", { allowZero: false });
    const ret = num(v, "returned", "Amount returned");
    const years = num(v, "years", "Years held", { optional: true, min: 0 });
    const roi = ((ret - inv) / inv) * 100;
    const stats = [S("ROI", pct(roi)), S(ret >= inv ? "Gain" : "Loss", money(Math.abs(ret - inv), cur(v)))];
    if (years > 0 && ret > 0) stats.push(S("Annualised ROI", pct((Math.pow(ret / inv, 1 / years) - 1) * 100)));
    return out(stats, ["Formula: (returned \u2212 invested) \u00f7 invested \u00d7 100"]);
  },
  "inflation-calculator": ({ values: v = {} }) => {
    const amount = num(v, "amount", "Amount");
    const rate = num(v, "rate", "Average inflation % per year");
    const years = num(v, "years", "Years", { min: 0 });
    const future = amount * Math.pow(1 + rate / 100, years);
    return out([S(`Cost of the same things in ${f(years, 2)} years`, money(future, cur(v))), S("Today's money will be worth", money(amount / Math.pow(1 + rate / 100, years), cur(v))), S("Purchasing power lost", pct((1 - 1 / Math.pow(1 + rate / 100, years)) * 100))], ["Uses the constant inflation rate you enter. Real inflation varies year to year; check your country's official CPI data for history."]);
  },
  "depreciation-calculator": ({ values: v = {} }) => {
    const cost = num(v, "cost", "Asset cost", { min: 0 });
    const salvage = num(v, "salvage", "Salvage value", { min: 0, optional: true });
    const life = Math.round(num(v, "life", "Useful life (years)", { min: 1 }));
    const method = String(v.method || "straight");
    const rows: (string | number)[][] = [];
    let book = cost;
    for (let y = 1; y <= life; y++) {
      let dep: number;
      if (method === "straight") dep = (cost - salvage) / life;
      else if (method === "double") dep = Math.min(book * (2 / life), Math.max(0, book - salvage));
      else dep = ((cost - salvage) * (life - y + 1)) / ((life * (life + 1)) / 2);
      book -= dep;
      rows.push([y, money(dep), money(book)]);
    }
    return out([S("Year 1 depreciation", String(rows[0][1])), S("Book value at end", String(rows[rows.length - 1][2]))], [method === "straight" ? "Straight-line: (cost \u2212 salvage) \u00f7 life" : method === "double" ? "Double-declining balance: 2 \u00f7 life \u00d7 book value, stopping at salvage" : "Sum-of-years' digits"], { table: { columns: ["Year", "Depreciation", "Book value"], rows } });
  },
  "salary-calculator": ({ values: v = {} }) => {
    const amount = num(v, "amount", "Pay", { min: 0 });
    const per = String(v.per || "year");
    const hours = num(v, "hours", "Hours per week", { min: 1 });
    const weeks = num(v, "weeks", "Weeks worked per year", { min: 1 });
    const y = per === "hour" ? amount * hours * weeks : per === "day" ? amount * 5 * weeks : per === "week" ? amount * weeks : per === "month" ? amount * 12 : amount;
    return out([S("Yearly", money(y, cur(v))), S("Monthly", money(y / 12, cur(v))), S("Bi-weekly", money(y / 26, cur(v))), S("Weekly", money(y / weeks, cur(v))), S("Daily (5-day week)", money(y / weeks / 5, cur(v))), S("Hourly", money(y / weeks / hours, cur(v)))], ["Gross pay before tax. Daily assumes a 5-day week."]);
  },
  "hourly-to-annual-salary": ({ values: v = {} }) => {
    const h = num(v, "hourly", "Hourly rate", { min: 0 });
    const hours = num(v, "hours", "Hours per week", { min: 0 });
    const weeks = num(v, "weeks", "Weeks per year", { min: 0 });
    const y = h * hours * weeks;
    return out([S("Annual salary", money(y, cur(v))), S("Monthly", money(y / 12, cur(v))), S("Weekly", money(h * hours, cur(v)))], ["Formula: hourly \u00d7 hours per week \u00d7 weeks per year (gross, before tax)."]);
  },
  "annual-to-monthly-salary": ({ values: v = {} }) => {
    const y = num(v, "annual", "Annual salary", { min: 0 });
    return out([S("Monthly", money(y / 12, cur(v))), S("Bi-weekly (26 pays)", money(y / 26, cur(v))), S("Weekly", money(y / 52, cur(v))), S("Hourly (40h week)", money(y / 52 / 40, cur(v)))]);
  },
  "overtime-calculator": ({ values: v = {} }) => {
    const rate = num(v, "rate", "Hourly rate", { min: 0 });
    const regular = num(v, "regular", "Regular hours", { min: 0 });
    const ot = num(v, "overtime", "Overtime hours", { min: 0 });
    const mult = num(v, "multiplier", "Overtime multiplier", { min: 1 });
    const reg = rate * regular, otPay = rate * mult * ot;
    return out([S("Total pay", money(reg + otPay, cur(v))), S("Regular pay", money(reg, cur(v))), S("Overtime pay", money(otPay, cur(v))), S("Overtime hourly rate", money(rate * mult, cur(v)))]);
  },
  "work-hours-calculator": ({ values: v = {} }) => {
    const start = String(v.start ?? ""), end = String(v.end ?? "");
    if (!/^\d{1,2}:\d{2}$/.test(start) || !/^\d{1,2}:\d{2}$/.test(end)) throw new ToolError("Enter start and end times like 09:00 and 17:30.");
    const toMin = (t: string) => Number(t.split(":")[0]) * 60 + Number(t.split(":")[1]);
    let mins = toMin(end) - toMin(start);
    if (mins < 0) mins += 1440; // overnight shift
    mins -= num(v, "break", "Break (minutes)", { min: 0, optional: true });
    if (mins < 0) throw new ToolError("The break is longer than the shift.");
    const days = num(v, "days", "Days", { min: 1, optional: true }) || 1;
    const total = mins * days;
    return out([S("Per day", `${Math.floor(mins / 60)} h ${mins % 60} min (${f(mins / 60, 2)} h)`), S(`Total for ${days} day${days === 1 ? "" : "s"}`, `${Math.floor(total / 60)} h ${total % 60} min (${f(total / 60, 2)} h)`)], toMin(end) < toMin(start) ? ["Treated as an overnight shift."] : []);
  },
  "fuel-cost-calculator": ({ values: v = {} }) => {
    const d = num(v, "distance", "Distance", { min: 0 });
    const eff = num(v, "efficiency", "Fuel economy", { min: 0, allowZero: false });
    const price = num(v, "price", "Fuel price", { min: 0 });
    const unit = String(v.unit || "l100");
    const litres = unit === "l100" ? (d * eff) / 100 : unit === "kml" ? d / eff : unit === "mpg-us" ? (d / eff) : d / eff;
    const vol = unit === "mpg-us" || unit === "mpg-uk" ? "gallons" : "litres";
    const people = Math.max(1, num(v, "people", "People sharing", { optional: true }) || 1);
    return out([S("Fuel cost", money(litres * price, cur(v))), S("Fuel needed", `${f(litres)} ${vol}`), S("Per person", money((litres * price) / people, cur(v)))]);
  },
  "electricity-cost-calculator": ({ values: v = {} }) => {
    const watts = num(v, "watts", "Power (watts)", { min: 0 });
    const hours = num(v, "hours", "Hours per day", { min: 0 });
    const price = num(v, "price", "Price per kWh", { min: 0 });
    const kwhDay = (watts * hours) / 1000;
    return out([S("Per day", `${money(kwhDay * price, cur(v))} (${f(kwhDay, 3)} kWh)`), S("Per month (30 days)", money(kwhDay * 30 * price, cur(v))), S("Per year", money(kwhDay * 365 * price, cur(v)))], ["kWh = watts \u00d7 hours \u00f7 1000. Check the device's real draw: the label usually shows the maximum."]);
  },
  "unit-price-calculator": ({ values: v = {} }) => {
    const p1 = num(v, "price1", "Price A", { min: 0 }), q1 = num(v, "qty1", "Quantity A", { allowZero: false });
    const p2 = num(v, "price2", "Price B", { min: 0, optional: true }), q2 = num(v, "qty2", "Quantity B", { optional: true });
    const u1 = p1 / q1;
    const stats = [S("Unit price A", money(u1, cur(v)))];
    if (p2 && q2) {
      const u2 = p2 / q2;
      stats.push(S("Unit price B", money(u2, cur(v))), S("Better deal", u1 === u2 ? "Same price" : u1 < u2 ? `A is ${pct(((u2 - u1) / u2) * 100)} cheaper per unit` : `B is ${pct(((u1 - u2) / u1) * 100)} cheaper per unit`));
    }
    return out(stats);
  },
  "bmi-calculator": ({ values: v = {} }) => {
    const metric = v.units !== "imperial";
    const w = metric || v.weightLb === undefined || v.weightLb === "" ? num(v, "weight", "Weight", { min: 1 }) : num(v, "weightLb", "Weight (lb)", { min: 1 });
    const kg = metric ? w : w * 0.45359237;
    const m = metric ? num(v, "height", "Height (cm)", { min: 30 }) / 100 : (num(v, "feet", "Feet", { min: 0 }) * 12 + num(v, "inches", "Inches", { min: 0, optional: true })) * 0.0254;
    if (m <= 0.3) throw new ToolError("Enter your height.");
    const bmi = kg / (m * m);
    const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy weight" : bmi < 30 ? "Overweight" : "Obesity";
    return out([S("BMI", f(bmi, 1)), S("Adult BMI category", cat), S("Weight at BMI 18.5 to 24.9", metric ? `${f(18.5 * m * m, 1)}\u2013${f(24.9 * m * m, 1)} kg` : `${f((18.5 * m * m) / 0.45359237, 0)}\u2013${f((24.9 * m * m) / 0.45359237, 0)} lb`)], ["The category uses the unrounded BMI and adult thresholds for ages 20 and older. BMI is a screening measure. A clinician can interpret it with other health information."]);
  },
  "bmr-calculator": ({ values: v = {} }) => {
    const kg = num(v, "weight", "Weight (kg)", { min: 1 });
    const cm = num(v, "height", "Height (cm)", { min: 30 });
    const age = num(v, "age", "Age", { min: 19 });
    const bmr = 10 * kg + 6.25 * cm - 5 * age + (v.sex === "female" ? -161 : 5);
    const act = Number(v.activity ?? 1.2);
    const tdee = bmr * act;
    if (!Number.isFinite(tdee) || bmr <= 0 || act <= 0) throw new ToolError("Check your age, height, weight and activity setting.");
    return out([S("BMR (at rest)", `${f(bmr, 0)} kcal/day`), S("Maintenance (with activity)", `${f(tdee, 0)} kcal/day`), S("Activity multiplier", `×${f(act, 3)}`)], [
      "The Mifflin–St Jeor equation estimates resting energy expenditure. Multiplying by the activity factor gives a rough daily estimate. Neither figure prescribes an intake.",
      ...(age > 78 ? ["This age is outside the 19–78 range of the original study. Interpret the estimate with particular caution."] : []),
    ]);
  },
  "body-fat-calculator": ({ values: v = {} }) => {
    const h = num(v, "height", "Height (cm)", { min: 30 });
    const neck = num(v, "neck", "Neck (cm)", { min: 1 });
    const waist = num(v, "waist", "Waist (cm)", { min: 1 });
    let bf: number;
    if (v.sex === "female") {
      const hip = num(v, "hip", "Hip (cm)", { min: 1 });
      if (waist + hip <= neck) throw new ToolError("Check the neck, waist and hip measurements in centimetres.");
      bf = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.221 * Math.log10(h)) - 450;
    } else {
      if (waist <= neck) throw new ToolError("Waist must be larger than neck for this formula.");
      bf = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(h)) - 450;
    }
    if (!Number.isFinite(bf) || bf <= 0 || bf >= 100) throw new ToolError("These values give a result outside the formula’s range. Check the measurements in centimetres.");
    return out([S("Body fat (US Navy method)", pct(bf, 1))], ["This estimate depends on where and how the tape measurements were taken. It cannot diagnose a health condition."]);
  },
  "body-surface-area-calculator": ({ values: v = {} }) => {
    const kg = num(v, "weight", "Weight (kg)", { min: 0.5 });
    const cm = num(v, "height", "Height (cm)", { min: 20 });
    const most = Math.sqrt((cm * kg) / 3600);
    const dub = 0.007184 * Math.pow(kg, 0.425) * Math.pow(cm, 0.725);
    return out([S("BSA (Mosteller)", `${f(most, 3)} m\u00b2`), S("BSA (Du Bois)", `${f(dub, 3)} m\u00b2`)], ["For reference only. Clinical dosing must be calculated and checked by a qualified professional."]);
  },
  "pregnancy-due-date-calculator": ({ values: v = {} }) => {
    const lmp = String(v.lmp ?? "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lmp)) throw new ToolError("Pick the first day of your last period.");
    const cycle = num(v, "cycle", "Cycle length (days)", { min: 20 });
    if (!Number.isInteger(cycle) || cycle > 45) throw new ToolError("Enter a whole cycle length from 20 to 45 days for this estimate.");
    const start = new Date(lmp + "T00:00:00Z");
    if (!Number.isFinite(start.getTime()) || start.toISOString().slice(0, 10) !== lmp) throw new ToolError("Choose a valid calendar date.");
    const due = addDaysISO(lmp, 280 + (cycle - 28));
    const today = new Date();
    const days = Math.floor((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) - new Date(lmp + "T00:00:00Z").getTime()) / 86400000);
    const conception = addDaysISO(lmp, 14 + (cycle - 28));
    const stats = [S("Estimated due date", fmtDate(due)), S("Estimated conception", fmtDate(conception))];
    if (days >= 0 && days < 300) stats.push(S("Gestational age today", `${Math.floor(days / 7)} weeks ${days % 7} days`));
    return out(stats, ["Naegele's rule (LMP + 280 days, adjusted for cycle length). The estimated conception date assumes the same cycle adjustment. Your maternity team can review dates with a dating scan."]);
  },
  "gpa-calculator": ({ values: v = {} }) => {
    const lines = String(v.courses ?? "").split(/\n/).map((l) => l.trim()).filter(Boolean);
    const POINTS: Record<string, number> = { "A+": 4, A: 4, "A-": 3.7, "B+": 3.3, B: 3, "B-": 2.7, "C+": 2.3, C: 2, "C-": 1.7, "D+": 1.3, D: 1, "D-": 0.7, F: 0 };
    let pts = 0, cred = 0;
    const rows: (string | number)[][] = [];
    for (const l of lines) {
      const parts = l.split(/[,\t;]|\s+/).filter(Boolean);
      const g = parts.find((p) => POINTS[p.toUpperCase()] !== undefined || /^\d(\.\d+)?$/.test(p) && Number(p) <= 4.3);
      const c = parts.filter((p) => p !== g).map(Number).find((n) => Number.isFinite(n) && n > 0);
      if (!g || !c) throw new ToolError(`Couldn't read \u201c${l}\u201d. Use one course per line: grade and credits, e.g. \u201cA- 3\u201d.`);
      const p = POINTS[g.toUpperCase()] ?? Number(g);
      pts += p * c;
      cred += c;
      rows.push([l, g.toUpperCase(), c, f(p * c, 2)]);
    }
    if (!cred) throw new ToolError("Add at least one course: grade and credits, e.g. \u201cB+ 4\u201d.");
    return out([S("GPA (4.0 scale)", f(pts / cred, 2)), S("Total credits", f(cred, 1))], ["Uses the common US 4.0 scale (A = 4, A\u2212 = 3.7 \u2026). Your institution may weight grades differently."], { table: { columns: ["Course", "Grade", "Credits", "Points"], rows } });
  },
  "grade-calculator": ({ values: v = {} }) => {
    const current = num(v, "current", "Current grade %", { min: 0 });
    const target = num(v, "target", "Target final grade %", { min: 0 });
    const weight = num(v, "weight", "Final exam weight %", { min: 0, allowZero: false });
    const need = (target - current * (1 - weight / 100)) / (weight / 100);
    return out([S("You need on the final", pct(need, 1))], [need > 100 ? "That's above 100%: the target isn't reachable with the final alone." : need <= 0 ? "You've already secured the target." : "Formula: (target \u2212 current \u00d7 (1 \u2212 weight)) \u00f7 weight"]);
  },
  "download-time-calculator": ({ values: v = {} }) => {
    const size = num(v, "size", "File size", { min: 0 });
    const sizeUnit = String(v.sizeUnit || "GB");
    const speed = num(v, "speed", "Speed", { allowZero: false, min: 0 });
    const speedUnit = String(v.speedUnit || "Mbps");
    const BYTES: Record<string, number> = { KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1048576, GiB: 1073741824 };
    const BITS: Record<string, number> = { Kbps: 1e3, Mbps: 1e6, Gbps: 1e9, "MB/s": 8e6 };
    const secs = (size * BYTES[sizeUnit] * 8) / (speed * BITS[speedUnit]);
    const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = Math.round(secs % 60);
    return out([S("Download time", `${h ? h + " h " : ""}${m ? m + " min " : ""}${s} s`), S("At 80% real-world efficiency", (() => { const t = secs / 0.8; return `${Math.floor(t / 3600)} h ${Math.floor((t % 3600) / 60)} min`; })())], ["Internet speeds are sold in megabits per second (Mbps); file sizes are in megabytes. 1 byte = 8 bits."]);
  },
  "bandwidth-calculator": ({ values: v = {} }) => {
    const views = num(v, "views", "Page views per month", { min: 0 });
    const size = num(v, "pageSize", "Average page size (MB)", { min: 0 });
    const redundancy = num(v, "redundancy", "Safety factor", { min: 1, optional: true }) || 1.5;
    const gb = (views * size * redundancy) / 1000;
    return out([S("Monthly bandwidth", `${f(gb, 2)} GB`), S("Average throughput", `${f((gb * 8e9) / (30 * 86400) / 1e6, 3)} Mbps`)]);
  },
  "compression-ratio-calculator": ({ values: v = {} }) => {
    const a = num(v, "original", "Original size", { min: 0, allowZero: false });
    const b = num(v, "compressed", "Compressed size", { min: 0 });
    return out([S("Compression ratio", `${f(a / b, 2)} : 1`), S("Space saved", pct((1 - b / a) * 100))]);
  },
  "age-calculator": ({ values: v = {} }) => {
    const dob = String(v.dob ?? "");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) throw new ToolError("Pick a date of birth.");
    const at = String(v.at || movingDefault("today"));
    const [y1, m1, d1] = dob.split("-").map(Number);
    const [y2, m2, d2] = at.split("-").map(Number);
    if (Date.UTC(y2, m2 - 1, d2) < Date.UTC(y1, m1 - 1, d1)) throw new ToolError("The date of birth is after the comparison date.");
    let years = y2 - y1, months = m2 - m1, days = d2 - d1;
    if (days < 0) {
      months--;
      days += new Date(Date.UTC(y2, m2 - 1, 0)).getUTCDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    const totalDays = Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
    let next = Date.UTC(y2, m1 - 1, d1);
    if (next < Date.UTC(y2, m2 - 1, d2)) next = Date.UTC(y2 + 1, m1 - 1, d1);
    const toBday = Math.round((next - Date.UTC(y2, m2 - 1, d2)) / 86400000);
    return out([S("Age", `${years} years, ${months} months, ${days} days`), S("Total days", totalDays.toLocaleString("en-US")), S("Total weeks", f(totalDays / 7, 1)), S("Next birthday in", toBday === 0 ? "Today! \ud83c\udf89" : `${toBday} days`), S("Born on a", new Date(Date.UTC(y1, m1 - 1, d1)).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" }))]);
  },
};

// calculators added from the Dec 2026 growth plan
Object.assign(processors, CALC_2026);

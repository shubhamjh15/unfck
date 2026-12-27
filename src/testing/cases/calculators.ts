import { err, fn, values as V, type Suite } from "../types";

const has = (vals: Record<string, unknown>, label: string, needle: string): ReturnType<typeof fn> =>
  fn(`${label} contains ${needle}`, { values: vals }, (o) => {
    const s = o.stats?.find((x) => x.label === label);
    return s?.value.includes(needle) ? undefined : `${label}: ${s?.value ?? "missing"} (stats: ${o.stats?.map((x) => x.label).join(" / ")})`;
  });
const E = (vals: Record<string, unknown>) => err({ values: vals });

export const suite: Suite = {
  "etsy-fee-calculator": [V({ price: 25, shipping: 5, quantity: 1, cost: 8, shipCost: 4, offsiteAds: 0 }, "Profit", "$14.70"), V({ price: 25, shipping: 5, quantity: 1, cost: 8, shipCost: 4, offsiteAds: 0 }, "Total Etsy fees", "$3.30"), E({ price: "", quantity: 1 })],
  "amazon-fba-calculator": [V({ price: 29.99, referral: 15, fbaFee: 5.5, cost: 7, inbound: 0.8, storage: 0.3 }, "Profit per unit", "$11.89"), V({ price: 1, referral: 15, fbaFee: 0, cost: 0, inbound: 0, storage: 0 }, "Referral fee", "$0.30", "minimum $0.30 referral fee"), V({ price: 1, referral: 15, minimum: 0, fbaFee: 0, cost: 0, inbound: 0, storage: 0 }, "Referral fee", "$0.15", "category with no minimum"), E({ price: 0, referral: 15 })],
  "twitch-bits-calculator": [V({ bits: 1000, where: "chat" }, "Streamer earns", "$10.00"), V({ bits: 1000, where: "extensions" }, "Streamer earns", "$8.00", "extensions pay 80%")],
  "roof-pitch-calculator": [V({ mode: "rise", rise: 6, run: 12, span: 0 }, "Pitch", "6/12"), V({ mode: "rise", rise: 6, run: 12, span: 0 }, "Angle", "26.57\u00b0"), V({ mode: "angle", angle: 45, span: 0 }, "Pitch", "12/12", "45 degrees is 12/12"), E({ mode: "rise", rise: 6, run: 0 })],
  "budget-template": [
    has({ income: 4000, split: "50-30-20" }, "Needs", "2,000"),
    fn("xlsx with formulas", { values: { income: 4000, split: "50-30-20" } }, async (o) => {
      const x = o.files?.find((f) => f.name.endsWith(".xlsx"));
      if (!x) return "no xlsx";
      const XLSX = await import("xlsx");
      const wb = XLSX.read(await x.blob.arrayBuffer());
      const ws = wb.Sheets[wb.SheetNames[0]];
      return ws["C18"]?.f?.startsWith("SUM(") ? undefined : `total cell: ${JSON.stringify(ws["C18"])}`;
    }),
    E({ income: 0, split: "50-30-20" }),
  ],
  "percentage-calculator": [V({ mode: "of", a: 20, b: 150 }, "20% of 150", "30"), V({ mode: "is-what", a: 30, b: 150 }, "30 is what % of 150", "20%"), V({ mode: "change", a: 50, b: 75 }, "Change from 50 to 75", "+50%"), E({ mode: "is-what", a: 1, b: 0 }), E({ mode: "of", a: "", b: 1 })],
  "percentage-increase-calculator": [V({ from: 200, percent: 15 }, "New value", "230")],
  "percentage-decrease-calculator": [V({ from: 200, percent: 15 }, "New value", "170")],
  "percentage-difference-calculator": [V({ a: 40, b: 50 }, "Percentage difference", "22.2222%"), E({ a: 0, b: 0 })],
  "discount-calculator": [V({ price: 80, discount: 25, extra: "" }, "Final price", "60.00"), V({ price: 100, discount: 20, extra: 10 }, "Effective discount", "28%")],
  "sales-tax-calculator": [V({ mode: "add", amount: 100, rate: 8.25 }, "Total with tax", "108.25"), V({ mode: "remove", amount: 108.25, rate: 8.25 }, "Price before tax", "100.00")],
  "gst-calculator": [V({ mode: "add", amount: 1000, rate: "18", split: true, currency: "\u20b9" }, "Price including GST", "\u20b91,180.00"), V({ mode: "add", amount: 2500000, rate: "18", split: false, currency: "\u20b9" }, "Price including GST", "\u20b929,50,000.00"), V({ mode: "add", amount: 1000, rate: "18", split: true, currency: "" }, "CGST (9%)", "90.00")],
  "reverse-gst-calculator": [V({ amount: 1180, rate: "18", currency: "" }, "Price excluding GST", "1,000.00")],
  "vat-calculator": [V({ mode: "remove", amount: 120, rate: 20, currency: "" }, "Net (excl. VAT)", "100.00")],
  "tip-calculator": [V({ bill: 64, tip: 15, people: 2 }, "Per person", "36.80")],
  "split-bill-calculator": [V({ bill: 100, people: 3, tax: 0, tip: 0 }, "Each person pays", "33.34")],
  "profit-calculator": [V({ cost: 60, revenue: 100 }, "Margin (of price)", "40%")],
  "profit-margin-calculator": [V({ cost: 60, margin: 40 }, "Selling price", "100.00"), E({ cost: 1, margin: 100 })],
  "markup-calculator": [V({ cost: 60, markup: 50 }, "Selling price", "90.00")],
  "break-even-calculator": [V({ fixed: 10000, price: 50, variable: 30 }, "Break-even units", "500"), E({ fixed: 1, price: 10, variable: 10 })],
  "simple-interest-calculator": [V({ principal: 10000, rate: 6, years: 3 }, "Interest", "1,800.00")],
  "compound-interest-calculator": [V({ principal: 1000, rate: 10, years: 2, frequency: "yearly", contribution: 0 }, "Future value", "1,210.00"), V({ principal: 1000, rate: 12, years: 1, frequency: "monthly", contribution: 0 }, "Future value", "1,126.83")],
  "emi-calculator": [V({ principal: 100000, rate: 10, tenure: 12, tenureUnit: "months", currency: "" }, "Monthly EMI", "8,791.59"), E({ principal: 0, rate: 10, tenure: 1 })],
  "loan-calculator": [fn("schedule length", { values: { principal: 1200, rate: 0, tenure: 12, tenureUnit: "months" } }, (o) => (o.table?.rows.length === 12 && o.stats?.[0].value === "100.00" ? undefined : JSON.stringify(o.stats)))],
  "mortgage-calculator": [V({ price: 400000, down: 20, downUnit: "percent", rate: 6.5, tenure: 30, tax: 0, insurance: 0 }, "Monthly payment (principal + interest)", "2,022.62")],
  "loan-payoff-calculator": [V({ balance: 1000, rate: 0, payment: 100 }, "Time to pay off", "0 years 10 months"), E({ balance: 10000, rate: 24, payment: 100 })],
  "credit-card-payoff-calculator": [V({ balance: 1000, apr: 0, payment: 100 }, "Months to pay off", "10")],
  "sip-calculator": [V({ monthly: 1000, rate: 12, years: 1, stepUp: 0, currency: "" }, "Maturity value", "12,809.33")],
  "fd-calculator": [V({ principal: 100000, rate: 7, years: 1, frequency: "quarterly", currency: "" }, "Maturity amount", "107,185.90")],
  "rd-calculator": [has({ monthly: 1000, rate: 0, months: 12, currency: "" }, "Maturity amount", "12,000.00")],
  "savings-goal-calculator": [V({ goal: 1200, current: 0, rate: 0, years: 1 }, "Save each month", "100.00")],
  "cagr-calculator": [V({ start: 1000, end: 2000, years: 5 }, "CAGR", "14.87%")],
  "roi-calculator": [V({ invested: 1000, returned: 1300, years: 0 }, "ROI", "30%")],
  "inflation-calculator": [V({ amount: 100, rate: 10, years: 1 }, "Cost of the same things in 1 years", "110.00")],
  "depreciation-calculator": [V({ cost: 10000, salvage: 1000, life: 5, method: "straight" }, "Year 1 depreciation", "1,800.00")],
  "salary-calculator": [V({ amount: 25, per: "hour", hours: 40, weeks: 52 }, "Yearly", "52,000.00")],
  "hourly-to-annual-salary": [V({ hourly: 20, hours: 40, weeks: 52 }, "Annual salary", "41,600.00")],
  "annual-to-monthly-salary": [V({ annual: 60000 }, "Monthly", "5,000.00")],
  "overtime-calculator": [V({ rate: 20, regular: 40, overtime: 5, multiplier: 1.5 }, "Total pay", "950.00")],
  "work-hours-calculator": [has({ start: "09:00", end: "17:30", break: 30, days: 5 }, "Total for 5 days", "40 h 0 min"), has({ start: "22:00", end: "06:00", break: 0, days: 1 }, "Per day", "8 h 0 min"), E({ start: "9", end: "17:00" })],
  "fuel-cost-calculator": [V({ distance: 300, efficiency: 7, unit: "l100", price: 2, people: 2 }, "Fuel cost", "42.00")],
  "electricity-cost-calculator": [has({ watts: 1000, hours: 1, price: 0.5 }, "Per day", "0.50 (1 kWh)")],
  "unit-price-calculator": [has({ price1: 5, qty1: 500, price2: 8, qty2: 1000 }, "Better deal", "B is 20% cheaper")],
  "bmi-calculator": [V({ units: "metric", weight: 70, height: 175 }, "BMI", "22.9"), V({ units: "imperial", weight: 154, feet: 5, inches: 9 }, "BMI", "22.7")],
  "bmr-calculator": [V({ sex: "male", age: 30, weight: 70, height: 175, activity: "1.2" }, "BMR (at rest)", "1,649 kcal/day")],
  "body-fat-calculator": [has({ sex: "male", height: 178, neck: 38, waist: 85 }, "Body fat (US Navy method)", "%")],
  "body-surface-area-calculator": [V({ weight: 70, height: 175 }, "BSA (Mosteller)", "1.845 m\u00b2")],
  "pregnancy-due-date-calculator": [has({ lmp: "2026-01-01", cycle: 28 }, "Estimated due date", "8 October 2026"), E({ lmp: "", cycle: 28 })],
  "gpa-calculator": [V({ courses: "A 3\nB 3" }, "GPA (4.0 scale)", "3.5"), E({ courses: "nonsense" })],
  "grade-calculator": [V({ current: 80, target: 85, weight: 50 }, "You need on the final", "90%")],
  "download-time-calculator": [V({ size: 1, sizeUnit: "GB", speed: 8, speedUnit: "Mbps" }, "Download time", "16 min 40 s")],
  "bandwidth-calculator": [V({ views: 1000, pageSize: 1, redundancy: 1 }, "Monthly bandwidth", "1 GB")],
  "compression-ratio-calculator": [V({ original: 1000, compressed: 250 }, "Compression ratio", "4 : 1")],
  "age-calculator": [V({ dob: "2000-02-29", at: "2024-02-28" }, "Age", "23 years, 11 months, 30 days"), V({ dob: "1990-01-01", at: "1990-01-02" }, "Total days", "1"), E({ dob: "2030-01-01", at: "2020-01-01" })],
};

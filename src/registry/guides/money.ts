import type { Guide } from "./types";

const PLAN = "It's a planning estimate, not financial advice: real products add fees, taxes and their own rounding.";

export const MONEY_GUIDES: Record<string, Guide> = {
  "sip-calculator": {
    title: "SIP Calculator: Mutual Fund Returns With Step-Up",
    description: "Estimate what a monthly SIP grows to at an expected return, with an optional yearly step-up. Worked examples, the formula, and how to read the result.",
    intro: [
      "Enter your monthly SIP amount, the return you expect each year and how many years you'll invest. You get the maturity value, the total you put in and the estimated gain. Add a yearly step-up if you plan to raise the SIP as your income grows; most people underestimate how much that changes the outcome.",
      "The calculator assumes each instalment goes in at the start of the month and the return is constant. Real mutual fund returns swing year to year, so treat the answer as a planning number. " + PLAN,
    ],
    steps: ["Enter the monthly investment.", "Enter the expected annual return (for example 12).", "Enter the years.", "Optional: add a yearly step-up %."],
    sections: [
      {
        h: "What ₹10,000 a month becomes",
        body: [
          {
            table: {
              columns: ["Scenario (12% a year, 15 years)", "You invest", "Maturity value", "Gain"],
              rows: [
                ["₹10,000 a month, flat", "₹18,00,000", "₹50,45,760", "₹32,45,760"],
                ["₹10,000 a month, +10% each year", "₹38,12,698", "₹86,83,849", "₹48,71,152"],
              ],
            },
          },
          "Raising the SIP by 10% each year roughly doubles what you invest, and lifts the final value by about 72%. That's because the larger instalments arrive while there's still plenty of time to compound.",
        ],
      },
      {
        h: "Time matters more than the amount",
        body: [
          {
            table: {
              columns: ["₹5,000 a month at 12%", "Invested", "Maturity value"],
              rows: [
                ["10 years", "₹6,00,000", "₹11,61,695"],
                ["20 years", "₹12,00,000", "₹49,95,740"],
                ["30 years", "₹18,00,000", "₹1,76,49,569"],
              ],
            },
          },
          "Going from 20 to 30 years adds only ₹6 lakh of your own money but more than triples the result. Starting early does more than finding a slightly better fund.",
        ],
      },
      {
        h: "Choosing a realistic return",
        body: [
          {
            list: [
              "Use a conservative figure, not last year's best fund. Many planners use 10 to 12% for diversified equity over long periods and 6 to 8% for debt funds.",
              "Run it twice, with an optimistic and a cautious rate. The gap between them is your real uncertainty.",
              "Returns here are before tax and before the fund's expense ratio, which already reduces the NAV.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What is the SIP formula?", a: "With instalments at the start of each month: FV = P × [((1 + r)ⁿ − 1) ÷ r] × (1 + r), where r is the monthly rate (annual ÷ 12) and n is the number of months. The step-up option raises P every 12 months." },
      { q: "Is SIP better than a lump sum?", a: "Neither is always better. A lump sum invested earlier has more time in the market; a SIP spreads your entry price and fits a monthly salary. Compare with the Compound Interest Calculator, which models a lump sum." },
      { q: "How does an FD compare?", a: "An FD's return is fixed and guaranteed; a SIP's isn't. Use the Fixed Deposit (FD) Calculator to see the guaranteed alternative for the same horizon." },
      { q: "Why is my fund's actual value different?", a: "Real returns vary month to month, instalment dates differ, and exit loads or taxes apply. The calculator assumes a smooth, constant return." },
    ],
  },

  "fd-calculator": {
    title: "FD Calculator: Fixed Deposit Maturity & Interest",
    description: "Calculate fixed deposit maturity with yearly, half-yearly, quarterly or monthly compounding. Examples, the formula, and why quarterly is the Indian default.",
    intro: [
      "Enter the deposit, the bank's interest rate and the term to see the maturity amount and interest earned. Compounding defaults to quarterly, which is how most Indian banks calculate cumulative FDs. You can switch it to compare.",
      "Tax isn't deducted. Interest on FDs is taxable at your slab rate, and banks deduct TDS once your yearly FD interest crosses the threshold. " + PLAN,
    ],
    steps: ["Enter the deposit amount.", "Enter the annual interest rate.", "Enter the term in years (decimals work: 1.5).", "Pick the compounding frequency."],
    sections: [
      {
        h: "Same rate, different compounding",
        body: [
          {
            table: {
              columns: ["₹1,00,000 at 7% for 3 years", "Maturity", "Interest"],
              rows: [
                ["Yearly", "₹1,22,504", "₹22,504"],
                ["Half-yearly", "₹1,22,926", "₹22,926"],
                ["Quarterly", "₹1,23,144", "₹23,144"],
                ["Monthly", "₹1,23,293", "₹23,293"],
              ],
            },
          },
          "More frequent compounding earns a little more, so a bank quoting 7% compounded quarterly beats another quoting 7% compounded yearly. Banks often show this as the \"annualised yield\": 7% quarterly works out to about 7.19% a year.",
        ],
      },
      {
        h: "Cumulative vs payout FDs",
        body: [
          "This calculator models a cumulative FD, where interest stays in and compounds until maturity. If you choose a monthly or quarterly payout FD, the interest is paid out instead and doesn't compound, so you earn simple interest. Use the Simple Interest Calculator for that case.",
        ],
      },
    ],
    faq: [
      { q: "What's the FD formula?", a: "A = P × (1 + r/n)^(n × t), where r is the annual rate as a decimal, n the compounding periods per year and t the years." },
      { q: "Is FD interest taxable?", a: "Yes, at your income-tax slab rate. Banks deduct TDS above a yearly threshold; submit Form 15G/15H if your total income is below the taxable limit." },
      { q: "FD or RD?", a: "An FD needs the full amount upfront; an RD lets you deposit monthly. See the Recurring Deposit (RD) Calculator for monthly deposits." },
      { q: "Can I compare with mutual funds?", a: "Use the SIP Calculator with a cautious return rate to compare." },
    ],
  },

  "rd-calculator": {
    title: "RD Calculator: Recurring Deposit Maturity Value",
    description: "Find the maturity of a monthly recurring deposit with quarterly compounding, the Indian bank and post office convention. Example, formula and limits.",
    intro: [
      "Enter your monthly deposit, the interest rate and the number of months. Each instalment compounds quarterly for the time it stays in the account: the first deposit earns for the whole term, the last one for just a month.",
      "That's the method most Indian banks use for recurring deposits, so results are close to bank quotes. Small differences come from each bank's rounding and the exact deposit dates. " + PLAN,
    ],
    steps: ["Enter the monthly deposit.", "Enter the annual interest rate.", "Enter the term in months (for example 24)."],
    sections: [
      {
        h: "Worked example",
        body: [
          {
            table: {
              columns: ["₹5,000 a month at 6.5% for 24 months", "Amount"],
              rows: [
                ["Total deposited", "₹1,20,000"],
                ["Maturity value", "₹1,28,425"],
                ["Interest earned", "₹8,425"],
              ],
            },
          },
          "The interest looks small next to an FD at the same rate because, on average, your money is only in the account for half the term.",
        ],
      },
      {
        h: "When an RD makes sense",
        body: [
          {
            list: [
              "Saving for a fixed date (a fee, a trip, a down payment) with guaranteed returns.",
              "Building a habit when you can't spare a lump sum.",
              "Missed instalments usually carry a small penalty, so set it on auto-debit.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How is RD interest calculated?", a: "Each monthly deposit grows as P × (1 + r/4)^(4 × months remaining ÷ 12), and the maturity is the sum of all of them." },
      { q: "RD or SIP?", a: "An RD is guaranteed; a SIP in equity funds can earn more but can also fall. Compare using the SIP Calculator." },
      { q: "Is RD interest taxable?", a: "Yes, like FD interest, at your slab rate. Compare with a lump sum in the Fixed Deposit (FD) Calculator." },
    ],
  },

  "simple-interest-calculator": {
    title: "Simple Interest Calculator: I = P × R × T",
    description: "Calculate simple interest and the total amount for any principal, rate and time. The formula, worked examples, and when simple vs compound interest applies.",
    intro: [
      "Enter the principal, the annual rate and the time in years to get the interest and the total. Simple interest is charged only on the original amount, never on interest already earned. It's what you'll see on many short personal loans between friends, some car loans, and FD payout schemes.",
      PLAN,
    ],
    steps: ["Enter the principal.", "Enter the annual rate in %.", "Enter the time in years (months ÷ 12)."],
    sections: [
      {
        h: "The formula",
        body: [
          { code: "Interest = P × R × T ÷ 100\nTotal    = P + Interest" },
          "Example: ₹10,000 at 6% for 3 years gives 10,000 × 6 × 3 ÷ 100 = ₹1,800 interest and ₹11,800 in total. For 9 months, use T = 0.75.",
        ],
      },
      {
        h: "Simple vs compound",
        body: [
          {
            table: {
              columns: ["₹10,000 at 10% a year", "Simple interest", "Compound (yearly)"],
              rows: [
                ["After 1 year", "₹11,000", "₹11,000"],
                ["After 5 years", "₹15,000", "₹16,105"],
                ["After 10 years", "₹20,000", "₹25,937"],
                ["After 20 years", "₹30,000", "₹67,275"],
              ],
            },
          },
          "Over one year they match; over long periods compounding pulls far ahead. Bank savings and FDs compound, so use the Compound Interest Calculator for those.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate simple interest for months?", a: "Convert months to years: 6 months is 0.5." },
      { q: "How do I find the rate if I know the interest?", a: "Rearrange: R = Interest × 100 ÷ (P × T)." },
      { q: "Do loans use simple interest?", a: "Most bank loans charge interest on the reducing balance, which is neither flat simple interest nor compound savings. The EMI Calculator handles those." },
    ],
  },

  "loan-calculator": {
    title: "Loan Calculator: Monthly Payment & Amortization",
    description: "Calculate a loan's monthly payment, total interest and a full month-by-month amortization table. Examples for car and personal loans, plus how to cut interest.",
    intro: [
      "Enter the loan amount, the annual interest rate and the term in years or months. You get the fixed monthly payment, the total interest and an amortization table showing how much of each payment goes to interest and how much reduces the balance.",
      "This is a standard reducing-balance loan: interest is charged each month on what you still owe, which is how most car, personal and student loans work. " + PLAN,
    ],
    steps: ["Enter the amount you'll borrow.", "Enter the annual interest rate.", "Enter the term and choose years or months.", "Read the payment, then scroll the table."],
    sections: [
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Loan", "Monthly payment", "Total interest"],
              rows: [
                ["$20,000 at 6.5% for 5 years", "$391.32", "$3,479.38"],
                ["₹5,00,000 at 10.5% for 5 years", "₹10,747", "₹1,44,817"],
              ],
            },
          },
          "Early payments are mostly interest. In the first month of the $20,000 loan, $108.33 of the $391.32 is interest; by the last month it's about $2.",
        ],
      },
      {
        h: "How to pay less interest",
        body: [
          {
            list: [
              "Shorten the term. The payment rises, but total interest falls sharply.",
              "Prepay early in the loan, when the balance is highest. Check the lender's prepayment charges first.",
              "Compare rates, not payments. A lower monthly payment from a longer term usually costs more overall.",
            ],
          },
          "To see how fast an extra payment clears the loan, use the Loan Payoff Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What formula does it use?", a: "Payment = P × i × (1 + i)ⁿ ÷ ((1 + i)ⁿ − 1), where i is the monthly rate and n the number of months." },
      { q: "Is this the same as an EMI?", a: "Yes, EMI is the Indian term for the same fixed monthly payment. The EMI Calculator adds a yearly schedule and lakh formatting." },
      { q: "Does it include fees or insurance?", a: "No. Add processing fees separately. For home loans with tax and insurance, use the Mortgage Calculator." },
    ],
  },

  "cagr-calculator": {
    title: "CAGR Calculator: Compound Annual Growth Rate",
    description: "Calculate CAGR between a starting and ending value over any number of years. Formula, worked examples, and why CAGR beats average return for comparisons.",
    intro: [
      "Enter a starting value, an ending value and the number of years to get the compound annual growth rate: the steady yearly rate that would turn the first number into the second. It works for investments, revenue, users, prices, anything that grows.",
      "CAGR smooths out the bumps. It tells you nothing about how volatile the ride was, only where it started and ended.",
    ],
    steps: ["Enter the starting value.", "Enter the ending value.", "Enter the number of years (decimals allowed)."],
    sections: [
      {
        h: "Formula and example",
        body: [
          { code: "CAGR = (End ÷ Start)^(1 ÷ Years) − 1" },
          "1,000 growing to 2,500 in 5 years: 2.5^(0.2) − 1 = 20.11% a year. The total growth is 150%, but that's spread over 5 compounding years, not 30% a year.",
        ],
      },
      {
        h: "Why not just average the yearly returns?",
        body: [
          "Because averages lie with volatility. An investment that gains 50% one year and loses 50% the next has an average return of 0%, but you're down 25% (100 becomes 150 becomes 75). Its CAGR is −13.4%, which matches what actually happened to your money.",
        ],
      },
    ],
    faq: [
      { q: "Can CAGR be negative?", a: "Yes. If the ending value is lower than the start, CAGR is negative." },
      { q: "What's a good CAGR?", a: "It depends on the asset and the risk. Compare with alternatives over the same period, for example an FD rate in the Fixed Deposit (FD) Calculator." },
      { q: "How is it different from ROI?", a: "ROI is total return over the whole period; CAGR is that return per year. The ROI Calculator shows both." },
      { q: "Can I project forward?", a: "Yes, use the Compound Interest Calculator with the CAGR as the rate." },
    ],
  },

  "roi-calculator": {
    title: "ROI Calculator: Return on Investment & Annualised",
    description: "Calculate return on investment as a percentage, the gain or loss, and the annualised ROI when you know how long you held it. Formula and pitfalls.",
    intro: [
      "Enter what you invested and what you got back to see the ROI, the gain or loss in money and, if you add the years held, the annualised return. The annualised figure is what makes different investments comparable.",
      "A 30% ROI sounds great until you learn it took 6 years. Annualised, that's 4.47% a year, less than many fixed deposits.",
    ],
    steps: ["Enter the amount invested (include fees and costs).", "Enter the amount returned or the current value.", "Optional: enter the years held."],
    sections: [
      {
        h: "Formula and example",
        body: [
          { code: "ROI            = (Returned − Invested) ÷ Invested × 100\nAnnualised ROI = (Returned ÷ Invested)^(1 ÷ Years) − 1" },
          "Invest 1,000, get back 1,300 after 2 years: ROI 30%, annualised 14.02%.",
        ],
      },
      {
        h: "Getting an honest number",
        body: [
          {
            list: [
              "Include every cost in \"invested\": brokerage, fees, taxes paid, ad spend, tools.",
              "For marketing ROI, use profit returned, not revenue, or you'll overstate it.",
              "Time matters. Always compare annualised returns, not raw ROI.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What's the difference between ROI and CAGR?", a: "They're closely related: annualised ROI is the CAGR of your money. The CAGR Calculator does the same for any growing number." },
      { q: "Can ROI be negative?", a: "Yes, a negative ROI means you lost money." },
      { q: "Does it handle multiple cash flows?", a: "No. For money added over time, like monthly SIPs, use the SIP Calculator." },
    ],
  },

  "percentage-increase-calculator": {
    title: "Percentage Increase Calculator: Add a Percent",
    description: "Add a percentage to any number: price hikes, salary raises, tax on top. Formula, examples, and why +20% then −20% doesn't get you back where you started.",
    intro: [
      "Enter an original value and the percentage to add. You get the new value and the amount added. Use it for salary raises, price increases, adding a markup or a tax.",
      "If you want the opposite question, \"by what percent did this go up?\", use the Percentage Calculator, which has a percentage-change mode.",
    ],
    steps: ["Enter the original value.", "Enter the increase in %.", "Read the new value."],
    sections: [
      {
        h: "Formula and examples",
        body: [
          { code: "New value = Original × (1 + % ÷ 100)" },
          {
            table: {
              columns: ["Original", "Increase", "New value"],
              rows: [
                ["₹50,000 salary", "12% raise", "₹56,000"],
                ["$80 price", "15%", "$92"],
                ["1,000 users", "250%", "3,500"],
              ],
            },
          },
        ],
      },
      {
        h: "Up then down isn't zero",
        body: [
          "Increase 100 by 20% and you get 120. Decrease 120 by 20% and you get 96, not 100. Each percentage applies to a different base. That's why a stock that falls 50% needs a 100% gain to recover. Check it with the Percentage Decrease Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I add 18% GST?", a: "Increase by 18%: ₹1,000 becomes ₹1,180. For GST specifically, the GST Calculator also splits CGST and SGST." },
      { q: "Can the percentage be over 100?", a: "Yes. A 250% increase means the new value is 3.5 times the original." },
      { q: "How do I find what percent something increased by?", a: "(New − Old) ÷ Old × 100. The Percentage Calculator does it for you." },
    ],
  },

  "percentage-decrease-calculator": {
    title: "Percentage Decrease Calculator: Subtract a %",
    description: "Subtract a percentage from any number: discounts, pay cuts, depreciation. Formula, examples, and how to reverse a decrease correctly.",
    intro: [
      "Enter an original value and the percentage to remove to get the new value and the amount taken off. Typical uses: a sale discount, a salary cut, weight loss targets, budget cuts.",
      "For stacked discounts like \"20% off, then an extra 10%\", the Discount Calculator applies them in sequence for you.",
    ],
    steps: ["Enter the original value.", "Enter the decrease in %.", "Read the new value."],
    sections: [
      {
        h: "Formula and examples",
        body: [
          { code: "New value = Original × (1 − % ÷ 100)" },
          {
            table: {
              columns: ["Original", "Decrease", "New value"],
              rows: [
                ["₹2,499", "30% off", "₹1,749.30"],
                ["90 kg", "10%", "81 kg"],
                ["$1,200 budget", "25% cut", "$900"],
              ],
            },
          },
        ],
      },
      {
        h: "Reversing a decrease",
        body: [
          "To find the original price before a discount, divide, don't add back. If something costs 80 after 20% off, the original was 80 ÷ 0.8 = 100. Adding 20% to 80 gives 96, which is wrong. The Percentage Increase Calculator shows why the two don't cancel.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate 30% off?", a: "Multiply by 0.7. ₹2,499 × 0.7 = ₹1,749.30." },
      { q: "Can a decrease be more than 100%?", a: "Mathematically the result goes negative. For prices that makes no sense; for things like profit it can." },
      { q: "How do I find the percent decrease between two numbers?", a: "(Old − New) ÷ Old × 100, or use the Percentage Calculator." },
    ],
  },

  "percentage-difference-calculator": {
    title: "Percentage Difference Calculator (vs % Change)",
    description: "Compare two values as a percentage of their average, the symmetric percent difference. When to use it instead of percent change, with worked examples.",
    intro: [
      "Enter two values to get their percentage difference: the gap divided by their average. Neither value is the \"original\", so swapping them gives the same answer. Use it to compare two prices, two lab measurements or two quotes.",
      "If one value came first (last year vs this year, old price vs new), you want percentage change instead, which the Percentage Calculator does.",
    ],
    steps: ["Enter value A.", "Enter value B.", "Read the percentage difference."],
    sections: [
      {
        h: "Difference vs change: same numbers, different answers",
        body: [
          {
            table: {
              columns: ["Values", "% difference", "% change A to B", "% change B to A"],
              rows: [
                ["40 and 50", "22.22%", "+25%", "−20%"],
                ["100 and 150", "40%", "+50%", "−33.33%"],
              ],
            },
          },
          { code: "% difference = |A − B| ÷ ((|A| + |B|) ÷ 2) × 100" },
          "Percentage change depends on direction; percentage difference doesn't. Pick the one that matches your question.",
        ],
      },
    ],
    faq: [
      { q: "When should I use percentage difference?", a: "When comparing two values with no natural starting point, like the same product at two stores." },
      { q: "Why is it different from percent change?", a: "Change divides by the original value; difference divides by the average of both." },
      { q: "What about percent error?", a: "Percent error compares a measured value with a known true value. Use the Percent Error Calculator." },
    ],
  },

  "profit-margin-calculator": {
    title: "Profit Margin Calculator: Price From Target Margin",
    description: "Find the selling price that hits a target profit margin, plus the equivalent markup. Why a 40% margin isn't a 40% markup, with a conversion table.",
    intro: [
      "Enter your cost and the profit margin you want, and get the selling price, the profit per unit and the equivalent markup. Margin is profit as a share of the selling price. That's how most businesses report profitability, and it's easy to confuse with markup.",
      "Adding 40% to your cost does not give you a 40% margin. It gives you 28.6%. This tool works backwards from the margin so the price is right.",
    ],
    steps: ["Enter the unit cost.", "Enter the target margin %.", "Read the selling price and the equivalent markup."],
    sections: [
      {
        h: "Margin vs markup",
        body: [
          { code: "Price  = Cost ÷ (1 − Margin)\nMargin = Profit ÷ Price\nMarkup = Profit ÷ Cost" },
          {
            table: {
              columns: ["Target margin", "Markup needed", "Price for a cost of 60"],
              rows: [
                ["20%", "25%", "75"],
                ["30%", "42.86%", "85.71"],
                ["40%", "66.67%", "100"],
                ["50%", "100%", "120"],
                ["60%", "150%", "150"],
              ],
            },
          },
          "A margin can never reach 100%, because that would mean the item cost nothing. Markup has no upper limit.",
        ],
      },
    ],
    faq: [
      { q: "What's a good profit margin?", a: "It varies hugely: groceries run a few percent, software can exceed 70%. Compare with your industry and include all costs." },
      { q: "I have a markup, not a margin. Which tool?", a: "Use the Markup Calculator." },
      { q: "How do I check an existing price?", a: "The Profit Calculator takes cost and selling price and shows margin and markup." },
    ],
  },

  "markup-calculator": {
    title: "Markup Calculator: Selling Price From Cost",
    description: "Calculate the selling price from cost and a markup percentage, with the profit per unit and the margin that markup really gives you.",
    intro: [
      "Enter the cost and your markup percentage to get the selling price, the profit per unit and the resulting margin. Retail, restaurants and wholesale often think in markup: \"we add 50% to cost\".",
      "The catch is that markup always looks bigger than the margin it produces. A 50% markup gives a 33.3% margin. If your accountant talks in margins, check this number.",
    ],
    steps: ["Enter the unit cost.", "Enter the markup %.", "Read the price, profit and equivalent margin."],
    sections: [
      {
        h: "Formula and example",
        body: [
          { code: "Price  = Cost × (1 + Markup ÷ 100)\nMargin = (Price − Cost) ÷ Price" },
          "Cost 60, markup 50%: price 90, profit 30, margin 33.33%.",
          {
            table: {
              columns: ["Markup", "Resulting margin"],
              rows: [
                ["25%", "20%"],
                ["50%", "33.33%"],
                ["100% (keystone pricing)", "50%"],
                ["200%", "66.67%"],
              ],
            },
          },
        ],
      },
      {
        h: "Before you set the price",
        body: [
          {
            list: [
              "Include shipping, payment fees and returns in the cost, not just the purchase price.",
              "Add tax on top of the final price, not into the markup.",
              "Check volume: the Break-Even Calculator tells you how many units cover your fixed costs.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Markup or margin?", a: "Markup is profit ÷ cost; margin is profit ÷ price. Work from a target margin with the Profit Margin Calculator." },
      { q: "What's keystone pricing?", a: "Doubling the cost, a 100% markup, which gives a 50% margin." },
      { q: "Can I check a price I already charge?", a: "Use the Profit Calculator with your cost and selling price." },
    ],
  },

  "inflation-calculator": {
    title: "Inflation Calculator: Future Cost & Lost Value",
    description: "See what something will cost in the future at an inflation rate you choose, what today's money will be worth, and how much purchasing power you lose.",
    intro: [
      "Enter an amount, an average yearly inflation rate and a number of years. You get three answers: what the same things will cost then, what today's money will be worth in today's terms, and the share of purchasing power lost.",
      "The rate is yours to choose. The calculator doesn't use historical CPI data, so pick a rate that matches where you live and your own spending.",
    ],
    steps: ["Enter an amount in today's money.", "Enter the average inflation rate per year.", "Enter the number of years."],
    sections: [
      {
        h: "What 6% inflation does over 10 years",
        body: [
          {
            table: {
              columns: ["Today", "Cost in 10 years at 6%", "Today's money worth in 10 years"],
              rows: [
                ["₹1,000", "₹1,791", "₹558"],
                ["₹10,00,000", "₹17,90,848", "₹5,58,395"],
              ],
            },
          },
          "At 6% a year, prices nearly double in 12 years (the \"rule of 72\": 72 ÷ 6 = 12). A lakh sitting in a 3% savings account loses real value every year.",
        ],
      },
      {
        h: "Using it for planning",
        body: [
          {
            list: [
              "Goals: a ₹10 lakh education fund needed in 20 years will cost about ₹32 lakh at 6% inflation. Plan the SIP for that number, not today's.",
              "Salary: a 5% raise with 6% inflation is a 1% real pay cut.",
              "Returns: subtract inflation to get your real return. An FD at 7% with 6% inflation earns about 1% in real terms, before tax.",
            ],
          },
          "Turn a future target into a monthly amount with the Savings Goal Calculator or the SIP Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What formula does it use?", a: "Future cost = Amount × (1 + rate)^years. Future value of today's money = Amount ÷ (1 + rate)^years." },
      { q: "What inflation rate should I use?", a: "Use your country's long-run CPI average as a baseline, and a higher rate for costs that rise faster, like education and healthcare." },
      { q: "How do I beat inflation?", a: "Investments whose returns exceed it over time. The Compound Interest Calculator shows growth at any rate." },
    ],
  },

  "bmi-calculator": {
    title: "BMI Calculator: Body Mass Index, Metric or Imperial",
    description: "Calculate your BMI from height and weight in kg/cm or lb/ft-in, see your WHO category and healthy weight range, and learn where BMI falls short.",
    intro: [
      "Enter your weight and height, in metric or imperial, to get your body mass index, the WHO category and the healthy weight range for your height. BMI is weight in kilograms divided by height in metres squared.",
      "It's a quick screening number, not a diagnosis. It can't tell muscle from fat, so athletes often read as overweight, and it doesn't show where fat sits, which matters more for health.",
    ],
    steps: ["Choose metric or imperial.", "Enter your weight.", "Enter your height (cm, or feet and inches).", "Read your BMI, category and healthy range."],
    sections: [
      {
        h: "WHO categories (adults)",
        body: [
          {
            table: {
              columns: ["BMI", "Category"],
              rows: [
                ["Below 18.5", "Underweight"],
                ["18.5 to 24.9", "Healthy weight"],
                ["25 to 29.9", "Overweight"],
                ["30 and above", "Obesity"],
              ],
            },
          },
          "Example: 70 kg at 175 cm is a BMI of 22.9, and the healthy range for that height is 56.7 to 76.3 kg.",
        ],
      },
      {
        h: "Lower cut-offs for South Asian adults",
        body: [
          "Research shows people of South Asian descent face higher diabetes and heart risk at lower BMIs. A WHO expert consultation suggested extra action points for Asian populations, and Indian clinical guidelines treat 23 and above as overweight and 25 and above as obese. This calculator shows the standard WHO categories; if you're South Asian, read a BMI of 23 to 25 as a signal to check waist size and blood markers.",
        ],
      },
      {
        h: "Where BMI misleads",
        body: [
          {
            list: [
              "Muscular people: high BMI, low body fat.",
              "Older adults: normal BMI can hide muscle loss.",
              "Children and teens: need age-and-sex percentile charts, not adult categories.",
              "Pregnancy: BMI doesn't apply.",
            ],
          },
          "For a fuller picture, add the Body Fat Calculator (waist and neck measurements) and the Calorie & BMR Calculator for daily energy needs.",
        ],
      },
    ],
    faq: [
      { q: "What's the BMI formula?", a: "BMI = weight (kg) ÷ height (m)². In pounds and inches: 703 × lb ÷ in²." },
      { q: "Is a BMI of 25 bad?", a: "It's the WHO boundary between healthy and overweight. It's a screening flag, not a verdict; waist size and fitness matter too." },
      { q: "Does BMI work for children?", a: "Not with adult categories. Children need BMI-for-age percentiles from a growth chart." },
      { q: "Why does my weight range look wide?", a: "The healthy BMI band (18.5 to 24.9) spans about 20 kg for an average adult height." },
    ],
  },

  "age-calculator": {
    title: "Age Calculator: Exact Age in Years, Months, Days",
    description: "Calculate exact age in years, months and days, total days and weeks, and days to your next birthday. Works for any date, including leap-day birthdays.",
    intro: [
      "Enter a date of birth to see the exact age today in years, months and days, plus total days, total weeks and how long until the next birthday. Set the \"Age on\" date to calculate age on any other day: an exam cut-off, a visa date, a retirement date.",
      "Everything runs in your browser; your date of birth isn't sent anywhere.",
    ],
    steps: ["Pick the date of birth.", "Optional: pick the date to calculate age on (blank means today).", "Read the age and the next birthday."],
    sections: [
      {
        h: "How the counting works",
        body: [
          {
            list: [
              "Years and months are calendar-based: from 15 March to 15 April is one month, whatever the month's length.",
              "Leftover days are counted from the last monthly anniversary, borrowing the length of the previous month when needed.",
              "Born on 29 February? In non-leap years your next birthday is counted as 1 March, the convention many countries use for legal age.",
            ],
          },
        ],
      },
      {
        h: "Common uses",
        body: [
          {
            table: {
              columns: ["Need", "Set \"Age on\" to"],
              rows: [
                ["Exam or job age limit", "The cut-off date in the notification"],
                ["School admission", "The admission year's reference date"],
                ["Retirement countdown", "Your retirement date"],
                ["Age at a past event", "The event's date"],
              ],
            },
          },
          "Government notices usually state age \"as on\" a specific date; using today's date instead can make you wrongly eligible or ineligible by a few days.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate age in days?", a: "The tool shows total days. You can also get the days between any two dates with the Date Difference Calculator." },
      { q: "How is age calculated for leap-day birthdays?", a: "In non-leap years the birthday is treated as 1 March." },
      { q: "What day of the week was I born?", a: "Use the Day of the Week Calculator with your birth date." },
      { q: "How many days until my birthday?", a: "Shown as \"Next birthday in\". For any other date, try the Days Until / Since Calculator." },
    ],
  },
};

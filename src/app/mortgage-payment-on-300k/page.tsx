"use client";

import { AmountMortgageCalculator } from "@/components/AmountMortgageCalculator";

const FAQS = [
  {
    question: "What is the monthly payment on a $300,000 mortgage?",
    answer:
      "At 6.5% for 30 years, a $300,000 loan costs about $1,896 per month in principal and interest. On a 15-year term at the same rate it is about $2,613 per month. Property taxes and homeowners insurance are extra and are usually added monthly through escrow, so your total housing payment (PITI) will be higher than these figures.",
  },
  {
    question: "How much interest will I pay on a $300,000 loan?",
    answer:
      "Over 30 years at 6.5%, total interest on $300,000 is about $382,600 — roughly 128% of the amount borrowed. A 15-year term at the same rate reduces total interest to about $170,400. The difference, more than $212,000, is the financial case for the shorter term when the higher payment fits your budget.",
  },
  {
    question: "What income do I need to afford a $300,000 mortgage?",
    answer:
      "The principal-and-interest payment alone (about $1,896 a month at 6.5% over 30 years) corresponds to a gross income of roughly $81,000 a year under the 28% housing guideline. With property taxes and insurance included, lenders typically want to see a higher income, and they also weigh your total debt-to-income ratio.",
  },
  {
    question: "How does a half-point rate change affect the $300,000 payment?",
    answer:
      "Each 0.5% of rate is worth about $98 a month on $300,000 over 30 years. At 6.0% the payment is about $1,799; at 7.0% it climbs to about $1,996. Over the full term that half point is worth roughly $35,000, which is usually more than any closing-cost negotiation.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free, run entirely in your browser, and need no sign-up. Change the loan amount, rate or term and the payment, comparison table and balance-by-year schedule update instantly.",
  },
];

const RELATED = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/amortization-calculator/", label: "Amortization Calculator" },
  { href: "/mortgage-refinance-calculator/", label: "Mortgage Refinance Calculator" },
  { href: "/15-vs-30-year-mortgage-calculator/", label: "15 vs 30 Year Mortgage" },
];

export default function MortgagePaymentOn300kPage() {
  return (
    <AmountMortgageCalculator
      slug="mortgage-payment-on-300k"
      title="Mortgage Payment on a $300,000 Loan"
      description="See the monthly payment and total interest on a $300,000 mortgage at today's rates, for 15, 20 and 30 year terms."
      formula="Monthly P&I = P × r(1+r)^n / ((1+r)^n − 1), where P is the loan amount, r is the monthly interest rate, and n is the number of monthly payments."
      example="A $300,000 loan at 6.5% over 30 years costs about $1,896 per month in principal and interest, with total interest of roughly $382,600 over the term. The same loan over 15 years costs about $2,613 per month but only about $170,400 in total interest — a saving of roughly $212,200."
      faqs={FAQS}
      relatedTools={RELATED}
      breadcrumbLabel="Mortgage Payment on $300,000"
      defaultLoan={300000}
      extraSections={
        <>
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Payment by rate and term on $300,000</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                The table above compares 15, 20 and 30 year terms at your rate. Two patterns are worth seeing. First,
                the 15-year payment is only about 38% higher than the 30-year payment, but the total interest drops
                by more than half. Second, most of the extra monthly cost of a shorter term buys principal, not
                interest — it is forced savings that builds equity from the first payment.
              </p>
              <div className="overflow-x-auto mt-3">
                <table className="w-full text-sm border border-border">
                  <thead className="bg-surface">
                    <tr className="text-left">
                      <th className="p-2 border-b border-border">30-year rate</th>
                      <th className="p-2 border-b border-border">Monthly P&amp;I</th>
                      <th className="p-2 border-b border-border">Total interest</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2">6.0%</td>
                      <td className="p-2">about $1,799</td>
                      <td className="p-2">about $347,500</td>
                    </tr>
                    <tr>
                      <td className="p-2">6.5%</td>
                      <td className="p-2">about $1,896</td>
                      <td className="p-2">about $382,600</td>
                    </tr>
                    <tr>
                      <td className="p-2">7.0%</td>
                      <td className="p-2">about $1,996</td>
                      <td className="p-2">about $418,500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Down payment scenarios for a $300,000 loan</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                A $300,000 loan amount does not tell you the home price until you add a down payment. With 20% down,
                a $300,000 loan means a $375,000 home and $75,000 cash upfront (plus closing costs). With 10% down
                the same loan matches a $333,000 home; with 30% down it matches a home near $429,000. Putting more
                down shrinks the loan, and that is often a better deal than chasing a small rate discount: dropping
                the loan from $300,000 to $240,000 (20% down on a $300,000 home) cuts the 30-year payment at 6.5%
                from about $1,896 to about $1,517 and saves roughly $136,000 in interest. See our{" "}
                <a href="/down-payment-on-300k-house/" className="text-green hover:underline">
                  down payment guide for a $300k house
                </a>{" "}
                for the full cash-to-close picture.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Where the money goes in the first five years</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                In year one on a $300,000 loan at 6.5%, about $19,400 of the $22,754 paid is interest and only about
                $3,400 reduces the balance. After five years of payments (about $113,800 in total) the balance is
                still roughly $281,000 — meaning about $95,000 went to interest and $19,000 to principal. This is
                standard amortization working as designed, but it shows why extra principal payments in the first
                five years punch above their weight: every extra dollar removes a dollar that would otherwise earn
                interest for decades.
              </p>
            </div>
          </section>
        </>
      }
    />
  );
}

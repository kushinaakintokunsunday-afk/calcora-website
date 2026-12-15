"use client";

import { AmountMortgageCalculator } from "@/components/AmountMortgageCalculator";

const FAQS = [
  {
    question: "What is the monthly payment on a $250,000 mortgage?",
    answer:
      "At 6.5% for 30 years, a $250,000 loan costs about $1,580 per month in principal and interest, and about $1,260 per month on a 15-year term at the same rate. Your actual payment also includes property taxes and homeowners insurance, which are usually collected monthly through an escrow account, so the PITI total will be higher.",
  },
  {
    question: "How much interest will I pay on a $250,000 loan?",
    answer:
      "Over a full 30-year term at 6.5%, total interest on $250,000 is about $318,900 — more than the amount borrowed. A 15-year term at the same rate cuts total interest to roughly $177,000. That gap is why the shorter term is often worth the higher monthly payment if your budget allows it.",
  },
  {
    question: "What income do I need to afford a $250,000 mortgage?",
    answer:
      "Using the common 28% guideline (housing costs no more than 28% of gross monthly income), the principal-and-interest payment alone implies a gross income of roughly $68,000 a year. Once property taxes and insurance are added, most lenders look for a higher income — and they also check your debt-to-income ratio, which includes car loans, cards and student loans.",
  },
  {
    question: "How does the interest rate change the $250,000 payment?",
    answer:
      "On a 30-year term, each 0.5% of rate is worth roughly $80 a month on $250,000. At 6.0% the payment is about $1,499; at 7.0% it rises to about $1,663. Small rate differences compound into tens of thousands over the life of the loan, which is why comparing rates across lenders matters more than negotiating fees.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free, run entirely in your browser, and do not require sign-up. Adjust the loan amount, rate and term to see your payment and a year-by-year balance table instantly.",
  },
];

const RELATED = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/amortization-calculator/", label: "Amortization Calculator" },
  { href: "/mortgage-refinance-calculator/", label: "Mortgage Refinance Calculator" },
  { href: "/15-vs-30-year-mortgage-calculator/", label: "15 vs 30 Year Mortgage" },
];

export default function MortgagePaymentOn250kPage() {
  return (
    <AmountMortgageCalculator
      slug="mortgage-payment-on-250k"
      title="Mortgage Payment on a $250,000 Loan"
      description="See the monthly payment and total interest on a $250,000 mortgage at today's rates, for 15, 20 and 30 year terms."
      formula="Monthly P&I = P × r(1+r)^n / ((1+r)^n − 1), where P is the loan amount, r is the monthly interest rate, and n is the number of monthly payments."
      example="A $250,000 loan at 6.5% over 30 years costs about $1,580 per month in principal and interest. Total interest over the full term is roughly $318,900. Shortening the term to 15 years raises the payment to about $2,178 but cuts total interest to roughly $177,000."
      faqs={FAQS}
      relatedTools={RELATED}
      breadcrumbLabel="Mortgage Payment on $250,000"
      defaultLoan={250000}
      extraSections={
        <>
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Rate sensitivity: what half a percent is worth</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                On a $250,000 loan over 30 years, moving from 6.0% to 6.5% raises the payment from about $1,499 to
                about $1,580 — roughly $81 a month, or close to $29,000 over the life of the loan. The same half
                percent costs about $81 a month whether you are comparing two lenders or deciding whether to lock a
                rate today or wait. Because the loan is fixed, that monthly difference never shrinks: it is the same
                $81 in year one and in year twenty-nine.
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-3">
                <li>
                  <strong>Rule of thumb:</strong> at 30 years, each $100,000 borrowed costs about $632 a month at
                  6.5%, $600 at 6.0%, and $665 at 7.0%.
                </li>
                <li>
                  <strong>Points math:</strong> one discount point (1% of the loan, $2,500 here) that buys down the
                  rate by 0.25% saves only about $40 a month — it takes more than five years to break even if you
                  stay in the home that long.
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">The income a $250,000 mortgage requires</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                Lenders start with two ratios. The front-end ratio compares housing costs (principal, interest,
                taxes and insurance) to gross income; 28% is the traditional ceiling. The back-end ratio adds all
                recurring debts and is usually capped near 36% to 43%. For the principal-and-interest payment alone
                on this loan (about $1,580 at 6.5% over 30 years), the 28% guideline implies a gross income near
                $68,000 — but taxes and insurance typically add $300–$600 a month, pushing the practical income
                requirement higher. Our{" "}
                <a href="/how-much-house-can-i-afford-100k-salary/" className="text-green hover:underline">
                  affordability guide for a $100k salary
                </a>{" "}
                walks through the full calculation.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Where the money goes in the first five years</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                Early mortgage payments are interest-heavy. In the first year on a $250,000 loan at 6.5%, roughly
                $16,100 of the $18,962 paid is interest and only about $2,800 reduces the balance. By year five the
                split improves, but the balance is still near $234,000. This front-loading is normal amortization,
                not a bank trick — and it is exactly why extra principal payments early in the loan are so
                effective. The balance-by-year table above shows the split for your rate and term.
              </p>
            </div>
          </section>
        </>
      }
    />
  );
}

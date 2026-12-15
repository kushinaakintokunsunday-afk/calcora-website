"use client";

import { AmountMortgageCalculator } from "@/components/AmountMortgageCalculator";

const FAQS = [
  {
    question: "What is the monthly payment on a $400,000 mortgage?",
    answer:
      "At 6.5% for 30 years, a $400,000 loan costs about $2,528 per month in principal and interest. A 15-year term at the same rate is about $3,484 per month. Add property taxes and homeowners insurance (usually collected monthly through escrow) and the total PITI payment will be several hundred dollars higher.",
  },
  {
    question: "How much interest will I pay on a $400,000 loan?",
    answer:
      "Over 30 years at 6.5%, total interest on $400,000 is about $510,200. A 15-year term at the same rate reduces total interest to roughly $227,100. Choosing the shorter term saves about $283,000 in interest in exchange for a payment about $956 higher each month.",
  },
  {
    question: "What income do I need to afford a $400,000 mortgage?",
    answer:
      "The principal-and-interest payment alone (about $2,528 a month) implies a gross income near $108,000 a year under the 28% housing guideline. Including property taxes and insurance, lenders typically look for an income well above $110,000, and they also factor in your other monthly debts through the debt-to-income ratio.",
  },
  {
    question: "How sensitive is the payment to the interest rate?",
    answer:
      "On $400,000 over 30 years, each 0.5% of rate is worth about $130 a month. At 6.0% the payment is about $2,398; at 7.0% it is about $2,661. Across the full term, that half point is worth roughly $47,000 — far more than most fee negotiations recover, so rate shopping across lenders is the highest-value step.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser with no sign-up. Adjust the amount, rate or term to update the payment, term comparison and balance-by-year schedule.",
  },
];

const RELATED = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/amortization-calculator/", label: "Amortization Calculator" },
  { href: "/mortgage-refinance-calculator/", label: "Mortgage Refinance Calculator" },
  { href: "/15-vs-30-year-mortgage-calculator/", label: "15 vs 30 Year Mortgage" },
];

export default function MortgagePaymentOn400kPage() {
  return (
    <AmountMortgageCalculator
      slug="mortgage-payment-on-400k"
      title="Mortgage Payment on a $400,000 Loan"
      description="See the monthly payment and total interest on a $400,000 mortgage at today's rates, for 15, 20 and 30 year terms."
      formula="Monthly P&I = P × r(1+r)^n / ((1+r)^n − 1), where P is the loan amount, r is the monthly interest rate, and n is the number of monthly payments."
      example="A $400,000 loan at 6.5% over 30 years costs about $2,528 per month in principal and interest, with total interest of roughly $510,200. Over 15 years the payment rises to about $3,484 but total interest falls to roughly $227,100."
      faqs={FAQS}
      relatedTools={RELATED}
      breadcrumbLabel="Mortgage Payment on $400,000"
      defaultLoan={400000}
      extraSections={
        <>
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Rate sensitivity: what half a percent is worth</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                At $400,000, a 0.5% rate difference is about $130 a month for 360 months — roughly $47,000 over the
                life of the loan. That usually dwarfs lender fees, application charges and discount points. The
                practical takeaway: get loan estimates from at least three lenders on the same day and compare the
                rate and the annual percentage rate (APR), not just the monthly payment, because fees rolled into
                the loan quietly raise both.
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-3">
                <li>
                  <strong>Per $100,000 rule:</strong> at 30 years, each $100,000 borrowed costs about $632 a month
                  at 6.5%.
                </li>
                <li>
                  <strong>Jumbo note:</strong> $400,000 is below the conforming loan limit in most U.S. counties, so
                  standard conforming rates generally apply; in high-cost counties the definition differs.
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">The income a $400,000 mortgage requires</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                Under the 28% front-end guideline, the principal-and-interest payment on this loan alone points to a
                gross income around $108,000. Add typical property taxes and insurance and the payment rises toward
                $3,000 a month, implying an income closer to $125,000–$130,000 for the same ratio. Lenders also
                apply the back-end debt-to-income test (all recurring debts), so clearing car payments and card
                balances before applying can matter as much as the headline income.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">What changes when you borrow $50,000 more</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                Every additional $50,000 borrowed at 6.5% over 30 years adds about $316 to the monthly payment and
                about $63,800 in lifetime interest. Stretching from a $350,000 loan to $400,000 is therefore not a
                marginal decision — it is roughly $3,800 a year in payments and nearly $64,000 in extra interest.
                If the larger home is a want rather than a need, keeping the loan smaller and applying the payment
                difference as extra principal is often the cheaper path to the same equity.
              </p>
            </div>
          </section>
        </>
      }
    />
  );
}

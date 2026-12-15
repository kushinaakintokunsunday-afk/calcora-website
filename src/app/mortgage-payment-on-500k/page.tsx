"use client";

import { AmountMortgageCalculator } from "@/components/AmountMortgageCalculator";

const FAQS = [
  {
    question: "What is the monthly payment on a $500,000 mortgage?",
    answer:
      "At 6.5% for 30 years, a $500,000 loan costs about $3,160 per month in principal and interest. On a 15-year term at the same rate it is about $4,355 per month. Property taxes and homeowners insurance come on top of these figures and are usually escrowed monthly, so plan for a PITI payment several hundred dollars higher.",
  },
  {
    question: "How much interest will I pay on a $500,000 loan?",
    answer:
      "Over the full 30-year term at 6.5%, total interest on $500,000 is about $637,700 — more than the loan itself. A 15-year term at the same rate cuts total interest to roughly $283,900, saving about $353,800 in exchange for a payment about $1,195 higher each month.",
  },
  {
    question: "What income do I need to afford a $500,000 mortgage?",
    answer:
      "Principal and interest alone (about $3,160 a month) implies a gross income near $135,000 under the 28% housing guideline. Once taxes and insurance are included, the practical requirement is higher, and lenders will also check your back-end debt-to-income ratio including cars, cards and student loans.",
  },
  {
    question: "Does loan size change the rate on $500,000?",
    answer:
      "In most U.S. counties $500,000 is within the conforming loan limit, so standard conforming pricing applies. In high-cost areas the conforming limit is higher still. Jumbo loan pricing (for amounts above the conforming limit) can carry slightly different rates and stricter reserve requirements, so confirm which category your loan falls into with each lender.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free, run entirely in your browser, and require no sign-up. Change the amount, rate or term to see the updated payment and balance schedule.",
  },
];

const RELATED = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/amortization-calculator/", label: "Amortization Calculator" },
  { href: "/mortgage-refinance-calculator/", label: "Mortgage Refinance Calculator" },
  { href: "/15-vs-30-year-mortgage-calculator/", label: "15 vs 30 Year Mortgage" },
];

export default function MortgagePaymentOn500kPage() {
  return (
    <AmountMortgageCalculator
      slug="mortgage-payment-on-500k"
      title="Mortgage Payment on a $500,000 Loan"
      description="See the monthly payment and total interest on a $500,000 mortgage at today's rates, for 15, 20 and 30 year terms."
      formula="Monthly P&I = P × r(1+r)^n / ((1+r)^n − 1), where P is the loan amount, r is the monthly interest rate, and n is the number of monthly payments."
      example="A $500,000 loan at 6.5% over 30 years costs about $3,160 per month in principal and interest, with total interest of roughly $637,700. Over 15 years the payment is about $4,355 and total interest falls to roughly $283,900."
      faqs={FAQS}
      relatedTools={RELATED}
      breadcrumbLabel="Mortgage Payment on $500,000"
      defaultLoan={500000}
      extraSections={
        <>
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Rate sensitivity: what half a percent is worth</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                On $500,000, each 0.5% of interest rate is worth about $163 a month over 30 years — close to $59,000
                across the life of the loan. At 6.0% the payment is about $2,998; at 7.0% it is about $3,327. At
                this loan size, shopping three lenders beats almost any other negotiation you can have, including
                lender credits and small fee waivers. Note that discount points follow the same math: one point
                costs $5,000 here, and a 0.25% buydown saving about $80 a month needs more than five years in the
                home to pay for itself.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">The income a $500,000 mortgage requires</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                The 28% front-end guideline puts the required gross income near $135,000 for principal and interest
                alone. Add property taxes (often $500 or more a month at this price point) and insurance, and the
                total housing payment approaches $3,800, implying an income in the $160,000 range for the same
                ratio. Reducing other debts before applying improves the back-end ratio and can qualify you even
                when the front-end ratio is tight.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Where the money goes in the first five years</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                In the first year on a $500,000 loan at 6.5%, roughly $32,300 of the $37,924 paid is interest; only
                about $5,600 reduces the balance. After five years (about $189,600 paid), roughly $158,000 has gone
                to interest and the balance is still near $469,000. Early extra principal payments are therefore
                unusually powerful on a loan this size: an extra $500 a month from the start can remove six figures
                of lifetime interest. Try it in our{" "}
                <a href="/mortgage-payoff-calculator/" className="text-green hover:underline">
                  mortgage payoff calculator
                </a>
                .
              </p>
            </div>
          </section>
        </>
      }
    />
  );
}

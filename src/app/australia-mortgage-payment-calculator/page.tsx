"use client";

import { CountryMortgageCalculator } from "@/components/CountryMortgageCalculator";

const FAQS = [
  {
    question: "What is a typical Australian home loan term?",
    answer:
      "30 years is the most common home loan term in Australia, giving lower repayments than shorter terms. The calculator accepts terms from 15 to 35 years so you can compare the trade-off between payment size and total interest.",
  },
  {
    question: "How much deposit do I need in Australia?",
    answer:
      "You can buy with as little as 5% deposit with many lenders, but below 20% deposit lenders usually require Lenders Mortgage Insurance (LMI), which adds to your upfront costs. A 20% deposit avoids LMI entirely and also unlocks sharper interest rates.",
  },
  {
    question: "Do Australian loans include council rates and insurance?",
    answer:
      "No. The repayment estimate covers principal and interest only. Council and water rates, building insurance and strata levies (for units) are paid separately, so budget extra each month on top of the loan repayment.",
  },
  {
    question: "What is stamp duty and how much is it?",
    answer:
      "Stamp duty (called transfer duty in some states) is a state government tax on the purchase, calculated on a sliding scale by property value and buyer type. On an $800,000 purchase in most states it runs to tens of thousands of dollars. First-home buyers may qualify for concessions or exemptions in their state, and it is added to your cash-to-close on top of the deposit.",
  },
  {
    question: "Is the calculator free?",
    answer:
      "Yes, Calcora tools are always free and run entirely in your browser. Enter your price, deposit, rate and term to see repayments instantly.",
  },
];

const RELATED = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/emi-calculator/", label: "EMI Calculator" },
  { href: "/loan-affordability-calculator/", label: "Loan Affordability" },
  { href: "/mortgage-refinance-calculator/", label: "Refinance Calculator" },
];

export default function AustraliaMortgagePage() {
  return (
    <CountryMortgageCalculator
      slug="australia-mortgage-payment-calculator"
      title="Australia Mortgage Payment Calculator"
      description="Estimate monthly Australian home loan repayments with deposit, interest rate and loan term. Includes guidance on LMI, stamp duty and offset accounts."
      formula="Monthly repayment = P × r(1+r)^n / ((1+r)^n − 1), where P is the loan amount after your deposit, r is the monthly interest rate, and n is the number of monthly repayments."
      example="On an $800,000 property with a 20% deposit ($160,000), the loan is $640,000. At 6.0% over 30 years the monthly repayment is about $3,837, with total interest of roughly $741,400 over the life of the loan. Stamp duty and purchase costs come on top of the deposit."
      faqs={FAQS}
      relatedTools={RELATED}
      breadcrumbLabel="Australia Mortgage Payment Calculator"
      defaultPrice={800000}
      defaultDepositPct={20}
      defaultRate={6.0}
      defaultTermYears={30}
      termOptions={[15, 20, 25, 30, 35]}
      priceLabel="Property Price ($)"
      depositLabel="Deposit (%)"
      rateLabel="Interest Rate (% p.a.)"
      extraSections={
        <>
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Lenders Mortgage Insurance: the cost of a small deposit</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                When your deposit is below 20% of the property value (a loan-to-value ratio above 80%), Australian
                lenders almost always require Lenders Mortgage Insurance. It protects the lender if you default —
                not you.
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-3">
                <li>
                  <strong>It is triggered by the LVR.</strong> At or above 80% LVR it is usually avoided; below that
                  it is normally required, and the premium rises steeply as the deposit shrinks.
                </li>
                <li>
                  <strong>The premium is substantial</strong> — commonly around one to three percent of the loan
                  amount, running into many thousands of dollars.
                </li>
                <li>
                  <strong>It can be paid upfront or capitalised</strong> into the loan. Capitalising means you pay
                  interest on it for the life of the loan.
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Stamp duty: the upfront cost nobody budgets for</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                Stamp duty is usually the largest single cash-to-close cost after the deposit. It is calculated by
                each state on a sliding scale, so the same $800,000 purchase costs meaningfully different duty in
                NSW, Victoria or Queensland, and first-home buyers often receive concessions below certain price
                thresholds. Always confirm the exact figure for your state and contract date — and remember duty is
                payable on settlement, not spread over the loan, unless your lender lets you capitalise it.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Offset, redraw and repayment frequency</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Offset accounts</strong> hold your savings against the loan balance. Interest is charged
                  only on the net amount, while the money stays accessible — popular with borrowers who keep large
                  buffers.
                </li>
                <li>
                  <strong>Redraw</strong> lets you withdraw extra repayments you have made, with no interest charged
                  on the repaid portion while it stays in the loan.
                </li>
                <li>
                  <strong>Fortnightly repayments</strong> effectively turn twelve monthly payments into thirteen a
                  year, shortening the term and saving interest. A fixed monthly calculator like this one is a
                  conservative baseline.
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">How lenders assess your application</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                Australian lenders do not assess you at the loan rate alone. Prudent lenders apply a serviceability
                buffer of at least 3% above the loan rate (and a floor rate for low-rate loans) to confirm you could
                still repay if rates rise. That is why a household can be declined at 6% even though the repayment
                fits today&apos;s budget. If your borrowing capacity comes back lower than expected, the usual fixes
                are a larger deposit, clearing small card limits (even at zero balances), or a shorter list of
                committed expenses in your application budget.
              </p>
            </div>
          </section>
        </>
      }
    />
  );
}

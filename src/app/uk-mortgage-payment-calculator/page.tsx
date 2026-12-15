"use client";

import { CountryMortgageCalculator } from "@/components/CountryMortgageCalculator";

const FAQS = [
  {
    question: "How much deposit do I need for a UK mortgage?",
    answer:
      "Most lenders require at least 5% deposit (95% loan-to-value), and the cheapest rates sit at 60–75% LTV. The larger your deposit, the wider the choice of lenders and the lower the rate — which is why the LTV band matters more than small differences in headline rates.",
  },
  {
    question: "What is the difference between a fixed rate and a tracker?",
    answer:
      "A fixed rate locks your interest rate for a set period (commonly two or five years), so the payment is predictable. A tracker follows the Bank of England base rate plus a margin, so payments move when the base rate changes. Fixes cost more upfront for certainty; trackers can be cheaper if rates fall.",
  },
  {
    question: "What are early repayment charges (ERCs)?",
    answer:
      "ERCs are penalties for repaying more than your allowance (often 10% of the balance per year) or clearing the mortgage during a fixed or discounted deal. They are usually a percentage of the amount repaid above the allowance and decline over the deal period — check your mortgage offer for the exact rules before overpaying.",
  },
  {
    question: "Does this calculator include stamp duty?",
    answer:
      "No — it estimates the repayment only. Stamp Duty Land Tax in England and Northern Ireland (Land Transaction Tax in Wales, LBTT in Scotland) is calculated on the purchase price bands and paid at purchase. Budget it separately alongside conveyancing and lender arrangement fees.",
  },
  {
    question: "Is the calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter the price, deposit, rate and term to estimate your UK mortgage repayment.",
  },
];

const RELATED = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/emi-calculator/", label: "EMI Calculator" },
  { href: "/loan-affordability-calculator/", label: "Loan Affordability" },
  { href: "/mortgage-refinance-calculator/", label: "Refinance Calculator" },
];

export default function UkMortgagePage() {
  return (
    <CountryMortgageCalculator
      slug="uk-mortgage-payment-calculator"
      title="UK Mortgage Payment Calculator"
      description="Estimate UK mortgage repayments by loan-to-value, interest rate and term. Covers product fees, early repayment charges, stamp duty and repayment types."
      formula="Monthly repayment = P × r(1+r)^n / ((1+r)^n − 1), where P is the loan after your deposit, r is the monthly rate, and n is the number of monthly payments."
      example="On a £400,000 home with a 10% deposit (£40,000), the loan is £360,000. At 4.5% over 30 years the repayment is about £1,824 per month, with total interest of roughly £296,700. Product fees and stamp duty are extra."
      faqs={FAQS}
      relatedTools={RELATED}
      breadcrumbLabel="UK Mortgage Payment Calculator"
      defaultPrice={400000}
      defaultDepositPct={10}
      defaultRate={4.5}
      defaultTermYears={30}
      termOptions={[20, 25, 30, 35]}
      priceLabel="Property Price (£)"
      depositLabel="Deposit (%)"
      rateLabel="Interest Rate (% p.a.)"
      extraSections={
        <>
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Loan-to-value: the single biggest lever on your rate</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                UK mortgage pricing is organised by loan-to-value (LTV) band: 60%, 75%, 80%, 85%, 90% and 95%.
                Crossing into a lower band (for example from 85% to 80% with a slightly bigger deposit) can unlock
                a materially lower rate and save far more than waiting for base rate moves. When you reach a renewal
                threshold — say your balance falls below 75% LTV — check whether a new product in the lower band
                beats simply rolling onto the lender&apos;s standard variable rate.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Product fees: the cost behind a low rate</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Arrangement/product fees</strong> commonly range from £0 to around £2,000. The lowest-rate
                  deals often carry the highest fees — compare the total cost over the deal period, not the rate
                  alone.
                </li>
                <li>
                  <strong>Adding the fee to the loan</strong> spreads it out with interest; paying upfront is
                  cheaper if you have the cash.
                </li>
                <li>
                  <strong>Free valuations and cashback</strong> on some products reduce the true cost — always
                  compare like for like using the APRC in the mortgage illustration.
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Fixed, tracker, and the Bank of England</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                A fixed rate insulates your payment from Bank of England base rate moves for the deal period. A
                tracker follows the base rate plus a guaranteed margin, so payments rise and fall with it. Discount
                deals track the lender&apos;s standard variable rate at their discretion. Most UK borrowers fix,
                because budgeting certainty outweighs the chance of saving on small base rate cuts — but if you will
                repay or move within the deal, shorter fixes and trackers often total cheaper once ERCs are counted.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Early repayment charges, overpayments and stamp duty</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Overpayment allowance:</strong> most deals allow penalty-free overpayments up to 10% of
                  the balance per year — the cheapest interest saving available on a fixed deal.
                </li>
                <li>
                  <strong>ERCs:</strong> repaying above the allowance during a fixed period typically costs 1–5%
                  of the excess, tapering over time.
                </li>
                <li>
                  <strong>Stamp duty:</strong> SDLT in England/NI, LTT in Wales and LBTT in Scotland use different
                  bands, and first-time buyer reliefs vary. Budget it in addition to the deposit; the repayment
                  calculator above covers the loan only.
                </li>
              </ul>
            </div>
          </section>
        </>
      }
    />
  );
}

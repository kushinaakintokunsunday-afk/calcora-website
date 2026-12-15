"use client";

import { CountryMortgageCalculator } from "@/components/CountryMortgageCalculator";

const FAQS = [
  {
    question: "What is the minimum down payment in Canada?",
    answer:
      "For properties under $500,000 the minimum down payment is 5%. Between $500,000 and $999,999 it is 5% on the first $500,000 plus 10% on the portion above $500,000. Properties at $1,000,000 or more require at least 20% down.",
  },
  {
    question: "What is the difference between term and amortization in Canada?",
    answer:
      "Your term is the length of your current mortgage contract (commonly five years for a fixed rate), after which you renew or refinance. Your amortization is how long it takes to pay the loan off in full at your current payment — commonly 25 years. Canadian payments are usually calculated with semi-annual compounding for fixed rates.",
  },
  {
    question: "Do I need mortgage insurance in Canada?",
    answer:
      "If your down payment is under 20%, mortgage default insurance (through CMHC or a private insurer) is required by law for federally regulated lenders. The premium is based on your loan-to-value ratio and is typically added to your mortgage balance.",
  },
  {
    question: "What is the mortgage stress test?",
    answer:
      "Under the federal stress test, you must qualify at the higher of your contract rate plus 2% or the benchmark floor rate (currently 5.25%). This means your income must support a payment higher than the one you will actually make at your contract rate.",
  },
  {
    question: "Is the calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter the price, down payment, rate and amortization to estimate your Canadian mortgage payment.",
  },
];

const RELATED = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/emi-calculator/", label: "EMI Calculator" },
  { href: "/loan-affordability-calculator/", label: "Loan Affordability" },
  { href: "/mortgage-refinance-calculator/", label: "Refinance Calculator" },
];

export default function CanadaMortgagePage() {
  return (
    <CountryMortgageCalculator
      slug="canada-mortgage-payment-calculator"
      title="Canada Mortgage Payment Calculator"
      description="Calculate Canadian mortgage payments with down payment, interest rate and amortization. Covers CMHC insurance, the stress test and closing costs."
      formula="Monthly payment = P × r(1+r)^n / ((1+r)^n − 1), where P is the loan amount after your down payment, r is the monthly rate, and n is the number of monthly payments in the amortization."
      example="On a $600,000 home with 20% down ($120,000), the loan is $480,000. At 5.5% over a 25-year amortization the payment is about $2,948 per month, with total interest of roughly $404,300. Land transfer tax and other closing costs are extra."
      faqs={FAQS}
      relatedTools={RELATED}
      breadcrumbLabel="Canada Mortgage Payment Calculator"
      defaultPrice={600000}
      defaultDepositPct={20}
      defaultRate={5.5}
      defaultTermYears={25}
      termOptions={[15, 20, 25, 30]}
      priceLabel="Home Price ($)"
      depositLabel="Down Payment (%)"
      rateLabel="Interest Rate (%)"
      extraSections={
        <>
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">Mortgage insurance and the minimum down payment</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Minimum down payment:</strong> 5% on the first $500,000 of price, 10% on the portion from
                  $500,000 to $999,999, and 20% at $1,000,000 or more.
                </li>
                <li>
                  <strong>Default insurance:</strong> with less than 20% down, CMHC or private mortgage default
                  insurance is required. Premiums scale with your loan-to-value ratio and are usually added to the
                  loan, so they are repaid (with interest) over time.
                </li>
                <li>
                  <strong>High-ratio vs conventional:</strong> loans above 80% LVR are called high-ratio and capped
                  at a 25-year amortization in most cases; conventional loans (20%+ down) may allow 30 years.
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">The two timers: term and amortization</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <p>
                Canada splits your mortgage into a short term and a long amortization. The term (often three to five
                years on a fixed rate) is your contract length: at renewal you pick a new rate and the remaining
                balance re-amortizes. The amortization (25 years is standard) is the total payoff schedule your
                payment is based on. Variable-rate mortgages usually keep the payment fixed and let the amortization
                drift; if rates rise enough, the payment adjusts at renewal — or triggers when the amortization
                would exceed the contract limit.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-navy mb-3">The stress test and closing costs</h2>
            <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Stress test:</strong> qualify at the greater of your rate plus 2% or the 5.25% benchmark
                  floor — budget for the approval payment, not the actual one.
                </li>
                <li>
                  <strong>Closing costs:</strong> typically 1.5% to 4% of the price, including land transfer tax
                  (Toronto buyers pay both provincial and municipal land transfer tax, with a first-time rebate),
                  legal fees, home inspection and property tax adjustments.
                </li>
                <li>
                  <strong>Ongoing costs:</strong> property tax, utilities, condo fees (if any) and home insurance
                  sit outside the principal-and-interest payment shown here.
                </li>
              </ul>
            </div>
          </section>
        </>
      }
    />
  );
}

"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "How much down payment do I need to buy a home?",
    answer:
      "It depends on the loan type. Conventional loans allow as little as 3% down, FHA loans 3.5%, and VA loans 0% for eligible borrowers. However, putting down less than 20% adds private mortgage insurance (PMI) — typically 0.3% to 1% of the loan per year — until you build 20% equity. Most buyers aim for 10%–20% to balance required cash against monthly cost.",
  },
  {
    question: "What is PMI and when does it go away?",
    answer:
      "PMI protects the lender (not you) if you default on a conventional loan with under 20% down. It is usually charged monthly and added to your payment. Once your balance falls to 80% of the home's value — through payments or appreciation — you can request cancellation on most conventional loans.",
  },
  {
    question: "How much cash do I need beyond the down payment?",
    answer:
      "Budget closing costs of roughly 2% to 5% of the purchase price for lender fees, title services, escrow prepaids and recording charges, plus moving costs. This calculator estimates closing costs at 2.5% of the price so you can see total cash to close, but your loan estimate will give exact figures.",
  },
  {
    question: "Does a bigger down payment always lower my rate?",
    answer:
      "Not always dollar-for-dollar, but lenders price by loan-to-value: crossing into the 80%, 75% or 70% LTV bands often unlocks better rates. Even without a rate change, a bigger down payment means a smaller loan, lower monthly payment and less total interest.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter any home price and down payment percentage to see the loan, monthly payment and cash to close.",
  },
];

const RELATED_TOOLS = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/down-payment-on-300k-house/", label: "Down Payment on a $300k House" },
  { href: "/loan-affordability-calculator/", label: "Loan Affordability Calculator" },
  { href: "/mortgage-payoff-calculator/", label: "Mortgage Payoff Calculator" },
];

function pmt(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export default function DownPaymentCalculatorPage() {
  const { money } = useMoney("down-payment-calculator");
  const [price, setPrice] = useState(350000);
  const [downPct, setDownPct] = useState(15);
  const [rate, setRate] = useState(6.5);
  const [termYears, setTermYears] = useState(30);

  const results = useMemo(() => {
    const safePrice = Math.max(0, price);
    const pct = Math.max(0, Math.min(100, downPct));
    const down = (safePrice * pct) / 100;
    const loan = safePrice - down;
    const monthly = pmt(loan, Math.max(0, rate), termYears);
    const pmi = pct < 20 ? (loan * 0.005) / 12 : 0;
    return { down, loan, monthly, pmi, cashToClose: down + safePrice * 0.025 };
  }, [price, downPct, rate, termYears]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Cash to close is more than the down payment</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Buyers routinely underestimate closing costs. Beyond lender origination, expect title insurance,
            escrow prepaid taxes and insurance (often several months collected upfront), appraisal and recording
            fees — typically 2% to 5% of the price in total. On a $350,000 home that is $7,000 to $17,500 before
            moving day. Our estimate uses 2.5%; your loan estimate will itemize the real figure, and it is worth
            asking each lender for it in writing.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Finding the sweet spot</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Below 20% down:</strong> possible from 3%–3.5%, but PMI applies and the loan — hence the
              payment and lifetime interest — is largest.
            </li>
            <li>
              <strong>At 20%:</strong> PMI drops off entirely and rate pricing often improves at the 80% LTV band.
            </li>
            <li>
              <strong>Beyond 20%:</strong> each extra point shrinks the loan and interest, but cash locked into the
              home cannot cover emergencies. Keep 3–6 months of expenses liquid first.
            </li>
          </ul>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="Down Payment Calculator"
        url="https://calcora.website/down-payment-calculator/"
        description="Work out your down payment, loan amount, monthly payment and cash to close for any home price and deposit percentage."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Down Payment Calculator", url: "https://calcora.website/down-payment-calculator/" },
        ]}
      />
      <CalculatorShell
        title="Down Payment Calculator"
        description="Work out your down payment, loan amount, monthly payment and estimated cash to close for any home."
        formula="Down payment = price × down%; loan = price − down payment. Monthly P&I: M = P × r(1+r)^n / ((1+r)^n − 1). Cash to close estimate adds closing costs at 2.5% of price."
        example="On a $350,000 home with 15% down ($52,500) at 6.5% over 30 years: loan $297,500, monthly principal and interest about $1,880, plus about $124 a month of PMI until you reach 20% equity. Estimated cash to close is about $61,250."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Down Payment Calculator" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput id="dpc-price" min={0} step={1000} label="Home Price ($)" prefix="$" value={price} onChange={setPrice} className={inputClass} />
          <NumberInput id="dpc-pct" min={0} max={100} step={0.5} label="Down Payment (%)" suffix="%" value={downPct} onChange={setDownPct} className={inputClass} />
          <NumberInput id="dpc-rate" min={0} max={30} step={0.1} label="Interest Rate (%)" suffix="%" value={rate} onChange={setRate} className={inputClass} />
          <div>
            <label htmlFor="dpc-term" className="block text-sm font-medium text-text-primary mb-1">
              Loan Term (years)
            </label>
            <select id="dpc-term" value={termYears} onChange={(e) => setTermYears(parseInt(e.target.value))} className={inputClass}>
              {[15, 20, 30].map((t) => (
                <option key={t} value={t}>
                  {t} years
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Down Payment</p>
              <p className="text-2xl font-bold text-navy">{money(results.down)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Loan Amount</p>
              <p className="text-2xl font-bold text-navy">{money(results.loan)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Monthly P&amp;I</p>
              <p className="text-2xl font-bold text-green">{money(results.monthly)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Est. Cash to Close</p>
              <p className="text-2xl font-bold text-navy">{money(results.cashToClose)}</p>
            </div>
          </div>
          {results.pmi > 0 && (
            <p className="text-xs text-text-muted mt-3">
              Estimated PMI at under 20% down: about {money(results.pmi)}/mo (0.5% of loan per year) — added on top
              of principal and interest until you reach 20% equity.
            </p>
          )}
        </div>

        <AdSlot slotId="down-payment-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

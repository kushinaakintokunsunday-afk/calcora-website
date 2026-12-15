"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "How much is a 20% down payment on a $300,000 house?",
    answer:
      "20% of $300,000 is $60,000. That leaves a $240,000 loan, which at 6.5% over 30 years costs about $1,517 per month in principal and interest. Reaching 20% also avoids private mortgage insurance (PMI) on a conventional loan.",
  },
  {
    question: "What is the minimum down payment on a $300,000 house?",
    answer:
      "Conventional loans can go as low as 3% down ($9,000 on a $300,000 home), and FHA loans as low as 3.5% ($10,500). VA loans offer 0% down for eligible veterans. Lower down payments mean higher monthly costs: at 3% down the loan is $291,000 (about $1,839 a month at 6.5%) plus PMI until you reach 20% equity.",
  },
  {
    question: "Is the down payment the only cash I need?",
    answer:
      "No. Budget closing costs of roughly 2% to 5% of the price ($6,000–$15,000 on a $300,000 home) for loan fees, title insurance, prepaid taxes and insurance, and recording charges. Keep a separate emergency fund after closing — lenders and common sense both want reserves left over.",
  },
  {
    question: "Should I put 20% down or keep cash invested?",
    answer:
      "20% down avoids PMI (often $80–$150 a month on this loan size) and qualifies for better rates, which is a guaranteed return. The trade-off is liquidity: tying cash into the home means less invested elsewhere. Many buyers aim for the smallest down payment that avoids PMI while keeping 3–6 months of expenses in reserve.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Adjust the down payment percentage to compare cash needed and monthly payments instantly.",
  },
];

const RELATED_TOOLS = [
  { href: "/down-payment-calculator/", label: "Down Payment Calculator" },
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/mortgage-payoff-calculator/", label: "Mortgage Payoff Calculator" },
  { href: "/how-much-house-can-i-afford-100k-salary/", label: "Afford $100k Salary Guide" },
];

function pmt(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export default function DownPaymentOn300kHousePage() {
  const { money } = useMoney("down-payment-on-300k-house");
  const [price, setPrice] = useState(300000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [termYears, setTermYears] = useState(30);

  const results = useMemo(() => {
    const safePrice = Math.max(0, price);
    const pct = Math.max(0, Math.min(100, downPct));
    const down = (safePrice * pct) / 100;
    const loan = safePrice - down;
    const monthly = pmt(loan, Math.max(0, rate), termYears);
    const pmi = pct < 20 ? (loan * 0.005) / 12 : 0;
    return { down, loan, monthly, pmi, totalMonthly: monthly + pmi, cashToClose: down + safePrice * 0.025 };
  }, [price, downPct, rate, termYears]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Down payment options on a $300,000 house</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-border">
              <thead className="bg-surface">
                <tr className="text-left">
                  <th className="p-2 border-b border-border">Down</th>
                  <th className="p-2 border-b border-border">Cash</th>
                  <th className="p-2 border-b border-border">Loan</th>
                  <th className="p-2 border-b border-border">Monthly P&amp;I at 6.5%/30yr</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2">3%</td>
                  <td className="p-2">$9,000</td>
                  <td className="p-2">$291,000</td>
                  <td className="p-2">about $1,839 (+ PMI)</td>
                </tr>
                <tr>
                  <td className="p-2">5%</td>
                  <td className="p-2">$15,000</td>
                  <td className="p-2">$285,000</td>
                  <td className="p-2">about $1,801 (+ PMI)</td>
                </tr>
                <tr>
                  <td className="p-2">10%</td>
                  <td className="p-2">$30,000</td>
                  <td className="p-2">$270,000</td>
                  <td className="p-2">about $1,707 (+ PMI)</td>
                </tr>
                <tr>
                  <td className="p-2">20%</td>
                  <td className="p-2">$60,000</td>
                  <td className="p-2">$240,000</td>
                  <td className="p-2">about $1,517</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">The down payment is not the only cash you need</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            On top of the down payment, expect closing costs of roughly 2% to 5% of the price — on this home,
            about $6,000 to $15,000 for lender fees, title insurance, escrow prepaids and recording charges. Our
            calculator estimates cash to close as the down payment plus 2.5% of the price ($67,500 at 20% down on a
            $300,000 home). Add moving costs and a furniture/appliance budget, and keep 3–6 months of expenses in
            reserve after closing; draining savings to reach 20% can leave you house-rich and cash-poor.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">What 20% actually buys you</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>No PMI:</strong> below 20% down, private mortgage insurance on a $270,000 loan (10% down) runs
              roughly $110 a month at 0.5% per year — pure cost until you reach 20% equity.
            </li>
            <li>
              <strong>Better rates:</strong> lenders price lower loan-to-value loans more keenly, so 20% down often
              buys a rate improvement on top of the smaller loan.
            </li>
            <li>
              <strong>Negotiating strength:</strong> a larger down payment signals commitment and can help in
              competitive markets.
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Is a bigger down payment always better?</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Beyond 20%, extra down payment buys a smaller loan but leaves less liquid savings. The return on extra
            down payment is your mortgage rate (guaranteed, after tax considerations aside); investing may earn
            more but with risk. A balanced approach: reach 20% to drop PMI, keep a full emergency fund, capture any
            employer retirement match, then consider extra principal payments — which stay flexible in a way a big
            down payment does not.
          </p>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="Down Payment on a $300,000 House"
        url="https://calcora.website/down-payment-on-300k-house/"
        description="How much cash you need for a $300,000 home: down payment options from 3% to 20%, closing costs, and the monthly payment each scenario produces."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Down Payment on a $300,000 House", url: "https://calcora.website/down-payment-on-300k-house/" },
        ]}
      />
      <CalculatorShell
        title="Down Payment on a $300,000 House"
        description="See the cash needed and monthly payment for a $300,000 home at every down payment level, from 3% to 20%."
        formula="Down payment = price × down%; loan = price − down payment. Monthly P&I uses M = P × r(1+r)^n / ((1+r)^n − 1). PMI estimate: 0.5% of the loan per year while under 20% down."
        example="At 20% down on a $300,000 home: $60,000 down, $240,000 loan, about $1,517 a month at 6.5% over 30 years, and roughly $67,500 total cash to close including estimated closing costs. At 10% down the payment rises to about $1,707 plus roughly $113 a month of PMI."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Down Payment on a $300,000 House" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput
            id="dp300-price"
            min={0}
            step={1000}
            label="Home Price ($)"
            prefix="$"
            value={price}
            onChange={setPrice}
            className={inputClass}
          />
          <NumberInput
            id="dp300-pct"
            min={0}
            max={100}
            step={0.5}
            label="Down Payment (%)"
            suffix="%"
            value={downPct}
            onChange={setDownPct}
            className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green"
          />
          <NumberInput
            id="dp300-rate"
            min={0}
            max={30}
            step={0.1}
            label="Interest Rate (%)"
            suffix="%"
            value={rate}
            onChange={setRate}
            className={inputClass}
          />
          <div>
            <label htmlFor="dp300-term" className="block text-sm font-medium text-text-primary mb-1">
              Loan Term (years)
            </label>
            <select
              id="dp300-term"
              value={termYears}
              onChange={(e) => setTermYears(parseInt(e.target.value))}
              className={inputClass}
            >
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
              Includes estimated PMI of {money(results.pmi)}/mo while under 20% down (total monthly about{" "}
              {money(results.totalMonthly)} before taxes and insurance).
            </p>
          )}
        </div>

        <AdSlot slotId="down-payment-on-300k-house-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

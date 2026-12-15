"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "How much house can I afford on a $100,000 salary?",
    answer:
      "Under the classic 28/36 rule at a 6.5% mortgage rate, a $100,000 salary supports a home price of roughly $325,000 with $20,000 down and no other monthly debts. Your exact ceiling depends on your debts, down payment, local property taxes and the rate you qualify for — run your numbers above.",
  },
  {
    question: "What is the 28/36 rule?",
    answer:
      "Lenders traditionally check two ratios: housing costs (principal, interest, taxes and insurance) should be at most 28% of gross monthly income, and housing plus all recurring debts (car loans, cards, student loans) at most 36%. Whichever ceiling is lower governs how much house you can buy.",
  },
  {
    question: "Why does my debt change the answer so much?",
    answer:
      "Because the 36% back-end ceiling binds once your monthly debts pass roughly $667 on a $100,000 salary. With $800 a month in debts, the affordable price in our example drops from about $327,000 to about $309,000. Clearing a car loan or a card balance before applying can raise your ceiling by tens of thousands.",
  },
  {
    question: "Does a bigger down payment let me buy more house?",
    answer:
      "Yes — a larger down payment shrinks the loan, so the same monthly budget supports a higher price. Money used for down payment is cash you cannot also keep as an emergency fund, so balance the bigger home against reserves and retirement saving.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter your salary, debts and down payment to see your payment-based ceiling instantly.",
  },
];

const RELATED_TOOLS = [
  { href: "/loan-affordability-calculator/", label: "Loan Affordability Calculator" },
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/dti-ratio-calculator/", label: "Debt-to-Income Calculator" },
  { href: "/down-payment-calculator/", label: "Down Payment Calculator" },
];

function pmt(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export default function Afford100kPage() {
  const { money } = useMoney("how-much-house-can-i-afford-100k-salary");
  const [salary, setSalary] = useState(100000);
  const [monthlyDebts, setMonthlyDebts] = useState(200);
  const [downPayment, setDownPayment] = useState(20000);
  const [rate, setRate] = useState(6.5);
  const [termYears, setTermYears] = useState(30);

  const results = useMemo(() => {
    const grossMonthly = Math.max(0, salary) / 12;
    const frontCap = grossMonthly * 0.28;
    const backCap = grossMonthly * 0.36 - Math.max(0, monthlyDebts);
    const cap = Math.min(frontCap, Math.max(0, backCap));
    const f = pmt(1, Math.max(0, rate), termYears);
    const taxInsPerDollar = (0.011 + 0.0035) / 12;
    const denom = f + taxInsPerDollar;
    const price = denom > 0 ? (cap + Math.max(0, downPayment) * f) / denom : 0;
    const loan = Math.max(0, price - Math.max(0, downPayment));
    const monthlyPI = loan * f;
    const monthlyTaxIns = price * taxInsPerDollar;
    return {
      frontCap,
      backCap: Math.max(0, backCap),
      cap,
      price,
      loan,
      monthlyPI,
      monthlyTaxIns,
      piti: monthlyPI + monthlyTaxIns,
      binding: frontCap <= backCap ? "28% housing rule" : "36% total-debt rule",
    };
  }, [salary, monthlyDebts, downPayment, rate, termYears]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">The 28/36 rule in plain terms</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            On a $100,000 salary, gross monthly income is about $8,333. The 28% front-end rule caps housing
            (principal, interest, taxes and insurance) near $2,333 a month. The 36% back-end rule caps housing plus
            all recurring debts near $3,000 a month. With $200 of monthly debts, the front-end rule binds and the
            payment-based ceiling is about $2,333 of PITI — which at 6.5% over 30 years, 1.1% property tax and
            0.35% insurance supports a price near $327,000 with $20,000 down.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Why the debt ceiling changes the answer</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            The two ceilings cross when monthly debts reach about $667 (8% of gross monthly income). Below that,
            the 28% housing rule governs. Above it, the 36% rule takes over and every extra dollar of debt removes
            a dollar of housing budget. In our example, raising debts from $200 to $800 a month lowers the
            affordable price from roughly $327,000 to roughly $309,000. Paying off a $400 car loan before applying
            is therefore worth far more than its balance suggests.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">What to fix before you apply</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Treat the ceiling as a maximum, not a target.</strong> Lenders approve at the edge; your
              budget should live below it with room for repairs, rate changes on assessments, and life.
            </li>
            <li>
              <strong>After-tax reality:</strong> $100,000 gross is roughly $78,000–$82,000 of take-home pay for
              most households. The 28% rule uses gross income, but your comfort uses net.
            </li>
            <li>
              <strong>Down payment changes the ceiling, not the rule:</strong> a larger down payment supports a
              higher price at the same payment — at the cost of your cash reserves.
            </li>
          </ul>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="How Much House Can I Afford on a $100k Salary?"
        url="https://calcora.website/how-much-house-can-i-afford-100k-salary/"
        description="A $100,000 salary supports roughly $300k-$350k of house under the 28/36 rule. See the exact payment-based ceiling with your debts and down payment."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "How Much House Can I Afford on a $100,000 Salary?", url: "https://calcora.website/how-much-house-can-i-afford-100k-salary/" },
        ]}
      />
      <CalculatorShell
        title="How Much House Can I Afford on a $100,000 Salary?"
        description="A $100,000 salary supports roughly a $325,000 home under the 28/36 rule at current rates. Enter your debts and down payment for your exact ceiling."
        formula="Max PITI = min(28% of gross monthly income, 36% of gross monthly income − monthly debts). Price solves PITI(price) = P&I(price − down) + price × 1.45%/12."
        example="On $100,000 with $200 of monthly debts and $20,000 down at 6.5% over 30 years: the 28% rule caps PITI at about $2,333 a month, supporting a price near $327,000. Raise monthly debts to $800 and the 36% rule binds instead, lowering the ceiling to roughly $309,000."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "How Much House Can I Afford on a $100,000 Salary?" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput
            id="aff100-salary"
            min={0}
            step={1000}
            label="Annual Salary ($)"
            prefix="$"
            value={salary}
            onChange={setSalary}
            className={inputClass}
          />
          <NumberInput
            id="aff100-debts"
            min={0}
            step={25}
            label="Monthly Debts ($)"
            prefix="$"
            value={monthlyDebts}
            onChange={setMonthlyDebts}
            className={inputClass}
          />
          <NumberInput
            id="aff100-down"
            min={0}
            step={500}
            label="Down Payment ($)"
            prefix="$"
            value={downPayment}
            onChange={setDownPayment}
            className={inputClass}
          />
          <NumberInput
            id="aff100-rate"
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
            <label htmlFor="aff100-term" className="block text-sm font-medium text-text-primary mb-1">
              Loan Term (years)
            </label>
            <select
              id="aff100-term"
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
              <p className="text-sm text-text-secondary">Max Home Price</p>
              <p className="text-2xl font-bold text-green">{money(results.price)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Loan Amount</p>
              <p className="text-2xl font-bold text-navy">{money(results.loan)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Monthly PITI (binding cap)</p>
              <p className="text-2xl font-bold text-navy">{money(results.piti)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Binding Rule</p>
              <p className="text-lg font-bold text-navy">{results.binding}</p>
            </div>
          </div>
          <p className="text-xs text-text-muted mt-3">
            Assumes property tax and insurance of 1.45% of price per year. 28% cap: {money(results.frontCap)}/mo · 36%
            cap after debts: {money(results.backCap)}/mo.
          </p>
        </div>

        <AdSlot slotId="how-much-house-can-i-afford-100k-salary-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

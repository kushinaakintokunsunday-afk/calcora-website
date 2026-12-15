"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "How is a HELOC payment calculated?",
    answer:
      "During the draw period (often 10 years), most HELOCs require interest-only payments: drawn balance × annual rate ÷ 12. After the draw period ends, you enter the repayment phase (often 20 years) and pay principal and interest on the balance, calculated like a standard amortizing loan.",
  },
  {
    question: "What does a HELOC cost on a $20,000 draw?",
    answer:
      "At 8.5% APR, drawing $20,000 costs about $142 a month interest-only. Over a 10-year draw period that is roughly $17,000 of interest if the balance stays drawn — plus the principal you still owe afterward. Keeping the drawn balance low is what keeps a HELOC cheap.",
  },
  {
    question: "HELOC vs home equity loan: which is cheaper?",
    answer:
      "A home equity loan is a lump sum with a fixed rate and fixed payment. A HELOC is a revolving line with a variable rate — you only pay interest on what you draw, which suits phased projects. If you know the exact amount and timeline, the fixed loan's predictable payment often wins; if spending is staged or uncertain, the HELOC's pay-as-you-draw structure usually costs less.",
  },
  {
    question: "What happens when the draw period ends?",
    answer:
      "You can no longer draw new funds, and payments switch to principal and interest over the repayment term (commonly 20 years). The payment jump surprises many borrowers: $20,000 at 8.5% over 20 repayment years is about $174 a month versus $142 interest-only — and larger draws jump far more. Plan for the repayment payment from day one.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter your line, drawn amount and rates to see both phases instantly.",
  },
];

const RELATED_TOOLS = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/mortgage-refinance-calculator/", label: "Mortgage Refinance Calculator" },
  { href: "/debt-payoff-calculator/", label: "Debt Payoff Calculator" },
  { href: "/mortgage-payoff-calculator/", label: "Mortgage Payoff Calculator" },
];

function pmt(principal: number, annualRatePct: number, months: number) {
  const r = annualRatePct / 100 / 12;
  if (months <= 0) return 0;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export default function HelocPage() {
  const { money } = useMoney("heloc-calculator");
  const [limitAmount, setLimitAmount] = useState(50000);
  const [drawn, setDrawn] = useState(20000);
  const [drawRate, setDrawRate] = useState(8.5);
  const [repayRate, setRepayRate] = useState(8.5);

  const results = useMemo(() => {
    const safeDrawn = Math.max(0, drawn);
    const ioMonthly = (safeDrawn * Math.max(0, drawRate)) / 1200;
    const repayMonthly = pmt(safeDrawn, Math.max(0, repayRate), 240);
    const utilization = limitAmount > 0 ? (safeDrawn / limitAmount) * 100 : 0;
    return { ioMonthly, ioTotal10y: ioMonthly * 120, repayMonthly, utilization };
  }, [limitAmount, drawn, drawRate, repayRate]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">The payment shock at the end of the draw period</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Interest-only payments feel deceptively light. On a $50,000 draw at 8.5%, the draw-period payment is
            about $354 a month; entering a 20-year repayment phase the same balance costs about $434 a month — and
            you can no longer borrow against the line. Borrowers who draw the full amount for consumption rather
            than a project with a finishing budget feel this most. If you model only the interest-only number, you
            are budgeting for the cheapest phase of the loan.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Variable rates and the prime connection</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Most HELOCs price at the prime rate plus a margin (your credit and loan-to-value decide the margin), so
            payments move with Federal Reserve policy. A 1% prime rise adds about $17 a month on a $20,000 drawn
            balance and $42 on $50,000. Fixed-rate lock options exist on some HELOCs for a portion of the balance;
            compare the lock fee and rate against simply choosing a fixed-rate home equity loan for known projects.
          </p>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="HELOC Calculator"
        url="https://calcora.website/heloc-calculator/"
        description="Estimate HELOC interest-only draw payments and the repayment-phase payment on the amount you have drawn from your credit line."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "HELOC Calculator", url: "https://calcora.website/heloc-calculator/" },
        ]}
      />
      <CalculatorShell
        title="HELOC Calculator"
        description="Estimate interest-only draw payments and the repayment-phase payment for a home equity line of credit."
        formula="Draw period: monthly interest = drawn balance × APR ÷ 12. Repayment phase (20 years): standard amortization payment on the drawn balance at the repayment rate."
        example="Drawing $20,000 from a $50,000 line at 8.5% costs about $142 a month interest-only during the 10-year draw period (roughly $17,000 of interest if the balance stays drawn). In the 20-year repayment phase the payment is about $174 a month."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "HELOC Calculator" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput id="heloc-limit" min={0} step={1000} label="Credit Limit ($)" prefix="$" value={limitAmount} onChange={setLimitAmount} className={inputClass} />
          <NumberInput id="heloc-drawn" min={0} step={500} label="Amount Drawn ($)" prefix="$" value={drawn} onChange={setDrawn} className={inputClass} />
          <NumberInput id="heloc-drawrate" min={0} max={30} step={0.1} label="Draw Period APR (%)" suffix="%" value={drawRate} onChange={setDrawRate} className={inputClass} />
          <NumberInput id="heloc-repayrate" min={0} max={30} step={0.1} label="Repayment APR (%)" suffix="%" value={repayRate} onChange={setRepayRate} className={inputClass} />
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Draw Payment (interest-only)</p>
              <p className="text-2xl font-bold text-green">{money(results.ioMonthly)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Repayment Payment (20-yr)</p>
              <p className="text-2xl font-bold text-navy">{money(results.repayMonthly)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Draw-Period Interest (10 yrs)</p>
              <p className="text-2xl font-bold text-navy">{money(results.ioTotal10y)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Line Utilization</p>
              <p className="text-2xl font-bold text-navy">{results.utilization.toFixed(0)}%</p>
            </div>
          </div>
        </div>

        <AdSlot slotId="heloc-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

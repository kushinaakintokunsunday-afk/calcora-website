"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "How much can extra payments save on a mortgage?",
    answer:
      "It depends on your balance, rate and extra amount, but the effect is large: on a $250,000 balance at 6.5% with 25 years remaining, an extra $200 a month pays the loan off about 66 months sooner and saves roughly $64,900 in interest. Early extra payments matter most because they remove principal that would otherwise accrue interest for decades.",
  },
  {
    question: "Is it better to pay extra monthly or make one large payment a year?",
    answer:
      "Monthly extras generally save slightly more because principal is reduced sooner, and they build the habit. One annual lump sum (like a tax refund or bonus) works too — the key is applying it to principal and confirming your servicer does not hold it in suspense. Either beats no extra payments at all.",
  },
  {
    question: "Should I pay extra on the mortgage or invest instead?",
    answer:
      "An extra mortgage payment earns a guaranteed, risk-free return equal to your mortgage rate. Investing may earn more, but with volatility and taxes. A common middle path: capture any employer retirement match first (an instant 50–100% return), keep 3–6 months of expenses saved, then direct surplus cash to whichever goal matters more to you.",
  },
  {
    question: "Are there prepayment penalties?",
    answer:
      "Most conventional and government mortgages issued in recent years have no prepayment penalty, but some loans — especially older or non-conforming ones — restrict large or frequent extra payments. Check your note or ask your servicer before sending a lump sum, and always specify in writing that extra funds go to principal.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter your balance, rate and extra payment to see months and interest saved instantly.",
  },
];

const RELATED_TOOLS = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/amortization-calculator/", label: "Amortization Calculator" },
  { href: "/15-vs-30-year-mortgage-calculator/", label: "15 vs 30 Year Mortgage" },
  { href: "/biweekly-mortgage-calculator/", label: "Biweekly Mortgage Calculator" },
];

function pmt(principal: number, annualRatePct: number, months: number) {
  const r = annualRatePct / 100 / 12;
  if (months <= 0) return 0;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

function simulate(balance: number, annualRatePct: number, payment: number) {
  const r = annualRatePct / 100 / 12;
  let bal = balance;
  let totalInterest = 0;
  let months = 0;
  while (bal > 0.005 && months < 1200) {
    const interest = bal * r;
    totalInterest += interest;
    bal = bal + interest - Math.min(payment, bal + interest);
    months += 1;
  }
  return { months, totalInterest };
}

export default function MortgagePayoffPage() {
  const { money } = useMoney("mortgage-payoff-calculator");
  const [balance, setBalance] = useState(250000);
  const [rate, setRate] = useState(6.5);
  const [remainingYears, setRemainingYears] = useState(25);
  const [extra, setExtra] = useState(200);

  const results = useMemo(() => {
    const bal = Math.max(0, balance);
    const safeRate = Math.max(0, rate);
    const basePayment = pmt(bal, safeRate, Math.max(1, Math.round(remainingYears)) * 12);
    const base = simulate(bal, safeRate, basePayment);
    const accelerated = simulate(bal, safeRate, basePayment + Math.max(0, extra));
    return {
      basePayment,
      baseMonths: base.months,
      baseInterest: base.totalInterest,
      newMonths: accelerated.months,
      newInterest: accelerated.totalInterest,
      monthsSaved: base.months - accelerated.months,
      interestSaved: base.totalInterest - accelerated.totalInterest,
    };
  }, [balance, rate, remainingYears, extra]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Why early extra payments punch above their weight</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            In the first half of a mortgage most of each payment is interest, so the balance falls slowly. An extra
            dollar of principal paid in year three avoids interest on that dollar for every remaining year — at
            6.5% over 22 years, roughly $3 of interest. The same dollar paid in the final year saves only a few
            cents. This compounding is why even a modest $100–$200 a month, started early, routinely removes years
            from the schedule and five figures of interest.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Before you prepay: three checks</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Emergency fund first:</strong> extra principal is illiquid. Keep 3–6 months of expenses
              accessible before accelerating payments.
            </li>
            <li>
              <strong>Employer match:</strong> capturing a 401(k) match is an immediate 50–100% return that almost
              always beats mortgage prepayment.
            </li>
            <li>
              <strong>Confirm in writing:</strong> tell your servicer extra funds are for principal, and verify the
              next statement shows the balance reduced — servicers occasionally misapply payments.
            </li>
          </ul>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="Mortgage Payoff Calculator"
        url="https://calcora.website/mortgage-payoff-calculator/"
        description="See how extra monthly payments shorten your mortgage. Months and interest saved when you pay more than the minimum."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Mortgage Payoff Calculator", url: "https://calcora.website/mortgage-payoff-calculator/" },
        ]}
      />
      <CalculatorShell
        title="Mortgage Payoff Calculator"
        description="See how extra monthly payments shorten your mortgage — months saved and interest avoided."
        formula="Baseline payment from the standard amortization formula; each month interest = balance × monthly rate, then principal reduces the balance. Extra payments are added to the monthly principal."
        example="On a $250,000 balance at 6.5% with 25 years left, the standard payment is about $1,691 and total interest about $256,400. Adding $200 a month pays the loan off in about 234 months instead of 300 — saving roughly 66 months and $64,900 in interest."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Mortgage Payoff Calculator" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput id="payoff-bal" min={0} step={1000} label="Remaining Balance ($)" prefix="$" value={balance} onChange={setBalance} className={inputClass} />
          <NumberInput id="payoff-rate" min={0} max={30} step={0.1} label="Interest Rate (%)" suffix="%" value={rate} onChange={setRate} className={inputClass} />
          <NumberInput id="payoff-years" min={1} max={40} step={1} label="Years Remaining" suffix=" yrs" value={remainingYears} onChange={setRemainingYears} className={inputClass} />
          <NumberInput id="payoff-extra" min={0} step={25} label="Extra Monthly Payment ($)" prefix="$" value={extra} onChange={setExtra} className={inputClass} />
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Standard Payment</p>
              <p className="text-2xl font-bold text-navy">{money(results.basePayment)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Payoff With Extra</p>
              <p className="text-2xl font-bold text-navy">{results.newMonths} months</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Months Saved</p>
              <p className="text-2xl font-bold text-green">{results.monthsSaved}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Interest Saved</p>
              <p className="text-2xl font-bold text-green">{money(results.interestSaved)}</p>
            </div>
          </div>
          <p className="text-xs text-text-muted mt-3">
            Without extras: {results.baseMonths} months and {money(results.baseInterest)} of interest. With extras:{" "}
            {money(results.newInterest)} of interest.
          </p>
        </div>

        <AdSlot slotId="mortgage-payoff-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

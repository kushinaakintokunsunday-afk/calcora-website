"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "What is the monthly payment difference between a 15 and 30 year mortgage?",
    answer:
      "On a $300,000 loan at 6.5%, the 15-year payment is about $2,613 per month versus about $1,896 on a 30-year term — a difference of roughly $717. The 15-year payment is about 38% higher, but far more of it goes to principal from the first month.",
  },
  {
    question: "How much interest does a 15-year mortgage save?",
    answer:
      "On $300,000 at 6.5%, total interest is about $382,600 over 30 years versus about $170,400 over 15 years — a saving of roughly $212,200. The saving comes from two effects: fewer years of interest accrual, and a balance that falls much faster each month.",
  },
  {
    question: "Why do 15-year mortgages usually have lower rates?",
    answer:
      "Lenders price 15-year loans slightly lower than 30-year loans because the shorter term means less duration risk and a faster return of capital. On a given day the 15-year rate is often 0.5% to 0.75% below the 30-year rate, which widens the total-interest saving further, though it also raises the monthly payment.",
  },
  {
    question: "Is a 30-year mortgage with extra payments the same as a 15-year?",
    answer:
      "Not quite. Prepaying a 30-year loan by the payment difference usually costs a little more total interest than a true 15-year loan at a lower rate, because the 30-year rate is typically higher. The advantage of the 30-year route is flexibility: the required payment stays lower in a tight month, while the 15-year payment is a contractual obligation.",
  },
  {
    question: "Which term should I choose?",
    answer:
      "Choose the 15-year term if the higher payment still leaves room for retirement saving, an emergency fund and irregular expenses — the interest saving is large and certain. Choose the 30-year term if cash-flow flexibility matters more, and prepay voluntarily when you can. Either way, compare today's actual rates for both terms rather than assuming a fixed spread.",
  },
];

const RELATED_TOOLS = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/biweekly-mortgage-calculator/", label: "Biweekly Mortgage Calculator" },
  { href: "/amortization-calculator/", label: "Amortization Calculator" },
  { href: "/mortgage-payoff-calculator/", label: "Mortgage Payoff Calculator" },
];

function pmt(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export default function FifteenVsThirtyPage() {
  const { money } = useMoney("15-vs-30-year-mortgage-calculator");
  const [loanAmount, setLoanAmount] = useState(300000);
  const [rate15, setRate15] = useState(5.9);
  const [rate30, setRate30] = useState(6.5);

  const results = useMemo(() => {
    const principal = Math.max(0, loanAmount);
    const m15 = pmt(principal, Math.max(0, rate15), 15);
    const m30 = pmt(principal, Math.max(0, rate30), 30);
    const int15 = m15 * 180 - principal;
    const int30 = m30 * 360 - principal;
    return { m15, m30, int15, int30, saved: int30 - int15, extraMonthly: m15 - m30 };
  }, [loanAmount, rate15, rate30]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">The opportunity cost argument</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            The standard counter-argument to the 15-year term is investing the payment difference instead. If the
            15-year payment is about $717 higher on a $300,000 loan, investing that $717 monthly at a hypothetical
            7% for 15 years grows to roughly $227,000 before taxes and fees — but you would still owe about
            $218,000 of the 30-year loan balance at that point, and you would have paid far more interest along the
            way. Run the numbers honestly: include
            the remaining balance in the 30-year scenario, use a realistic after-tax return, and the 15-year term
            wins in most rate environments unless investment returns are consistently exceptional. The guaranteed,
            tax-free return of avoiding 6.5% mortgage interest is hard to beat with a volatile market.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">What the monthly difference really buys</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Viewed month by month, the 15-year premium is not lost money — on a $300,000 loan at the rates above,
            most of the extra $717 in the first year is principal that would otherwise still be owed in year 29. By
            the end of year 15 the 15-year borrower owns the home outright, while the 30-year borrower still owes
            roughly $218,000. The real question is not whether the 15-year costs more each month — it does — but
            whether your budget can absorb it without starving retirement contributions, which often carry an
            employer match that beats even the mortgage interest saving.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Making the decision</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Pick 15 years</strong> if the payment fits comfortably with 3–6 months of expenses saved and
              retirement contributions on track.
            </li>
            <li>
              <strong>Pick 30 years</strong> if income is variable, a single earner carries the household, or you
              value the lower contractual payment — then prepay opportunistically.
            </li>
            <li>
              <strong>Expected to move within 7 years?</strong> The interest advantage shrinks because both loans
              are mostly interest early on; the 30-year flexibility often wins.
            </li>
          </ul>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="15 vs 30 Year Mortgage Calculator"
        url="https://calcora.website/15-vs-30-year-mortgage-calculator/"
        description="Compare a 15-year and 30-year mortgage side by side: monthly payment, total interest and how much the shorter term saves you."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "15 vs 30 Year Mortgage Calculator", url: "https://calcora.website/15-vs-30-year-mortgage-calculator/" },
        ]}
      />
      <CalculatorShell
        title="15 vs 30 Year Mortgage Calculator"
        description="Compare a 15-year and a 30-year mortgage side by side: monthly payment, total interest, and how much the shorter term saves."
        formula="Monthly payment = P × r(1+r)^n / ((1+r)^n − 1) for each term, using that term's rate. Interest saved = (30-year total interest) − (15-year total interest)."
        example="On a $300,000 loan at 6.5%, the 30-year payment is about $1,896 with roughly $382,600 in total interest. A 15-year loan at 5.9% costs about $2,515 a month but only about $152,800 in total interest — saving roughly $229,900. Enter your own rates above to compare today's offers."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "15 vs 30 Year Mortgage Calculator" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <NumberInput
            id="v1530-amount"
            min={0}
            step={1000}
            label="Loan Amount ($)"
            prefix="$"
            value={loanAmount}
            onChange={setLoanAmount}
            className={inputClass}
          />
          <NumberInput
            id="v1530-rate15"
            min={0}
            max={30}
            step={0.1}
            label="15-Year Rate (%)"
            suffix="%"
            value={rate15}
            onChange={setRate15}
            className={inputClass}
          />
          <NumberInput
            id="v1530-rate30"
            min={0}
            max={30}
            step={0.1}
            label="30-Year Rate (%)"
            suffix="%"
            value={rate30}
            onChange={setRate30}
            className={inputClass}
          />
        </div>

        <div className="overflow-x-auto rounded-lg border border-border mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="px-4 py-3 text-left font-medium text-text-primary">Comparison</th>
                <th className="px-4 py-3 text-right font-medium text-text-primary">15-Year Term</th>
                <th className="px-4 py-3 text-right font-medium text-text-primary">30-Year Term</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border hover:bg-surface/50">
                <td className="px-4 py-2.5 text-text-primary">Monthly Payment</td>
                <td className="px-4 py-2.5 text-right text-text-primary font-semibold">{money(results.m15)}</td>
                <td className="px-4 py-2.5 text-right text-text-primary">{money(results.m30)}</td>
              </tr>
              <tr className="border-b border-border hover:bg-surface/50">
                <td className="px-4 py-2.5 text-text-primary">Total Interest</td>
                <td className="px-4 py-2.5 text-right text-green font-semibold">{money(results.int15)}</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">{money(results.int30)}</td>
              </tr>
              <tr className="hover:bg-surface/50">
                <td className="px-4 py-2.5 text-text-primary">Total Paid</td>
                <td className="px-4 py-2.5 text-right text-text-primary">{money(results.m15 * 180)}</td>
                <td className="px-4 py-2.5 text-right text-text-secondary">{money(results.m30 * 360)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Interest Saved with 15-Year Term</p>
              <p className="text-2xl font-bold text-green">{money(results.saved)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Extra Monthly Payment (15-yr)</p>
              <p className="text-2xl font-bold text-navy">{money(results.extraMonthly)}</p>
            </div>
          </div>
        </div>

        <AdSlot slotId="15-vs-30-year-mortgage-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

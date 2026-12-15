"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "How does an HSA grow?",
    answer:
      "Contributions (yours plus any employer seed money) are invested and compound over time. The future value is the annual total contribution times the annuity factor for your return and years. For example, $4,000 a year at 7% for 20 years grows to about $164,000, of which $80,000 is contributions and about $84,000 is growth.",
  },
  {
    question: "What is the triple tax benefit?",
    answer:
      "An HSA is the only account with three tax advantages: contributions reduce taxable income (when made through payroll they also skip Social Security and Medicare taxes), growth is tax-free, and withdrawals for qualified medical expenses are tax-free. After age 65, non-medical withdrawals are taxed like a traditional IRA but remain penalty-free.",
  },
  {
    question: "What are the HSA contribution limits?",
    answer:
      "Limits are set by the IRS each year and depend on whether you have self-only or family coverage under a high-deductible health plan. For 2025 the limits were $4,300 for self-only and $8,550 for family coverage, with a $1,000 catch-up from age 55. Check the current year's IRS figures before exceeding them, and note employer contributions count toward the same limit.",
  },
  {
    question: "Can I invest my HSA or must it stay in cash?",
    answer:
      "Most HSA custodians let you invest once the cash balance passes a threshold (often $1,000–$2,000), typically in mutual funds or ETFs. Cash-only HSAs earn little, so long-horizon savers usually invest and pay current medical bills from cash flow, saving receipts for possible tax-free reimbursement later.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter your contributions, years and expected return to project your HSA balance.",
  },
];

const RELATED_TOOLS = [
  { href: "/retirement-calculator/", label: "Retirement Calculator" },
  { href: "/401k-calculator/", label: "401(k) Calculator" },
  { href: "/paycheck-calculator/", label: "Paycheck Calculator" },
  { href: "/roth-vs-traditional-calculator/", label: "Roth vs Traditional" },
];

export default function HsaPage() {
  const { money } = useMoney("hsa-calculator");
  const [employeeAnnual, setEmployeeAnnual] = useState(3000);
  const [employerAnnual, setEmployerAnnual] = useState(1000);
  const [years, setYears] = useState(20);
  const [returnPct, setReturnPct] = useState(7);
  const [taxPct, setTaxPct] = useState(22);

  const results = useMemo(() => {
    const annual = Math.max(0, employeeAnnual) + Math.max(0, employerAnnual);
    const n = Math.max(0, Math.round(years));
    const r = Math.max(0, returnPct) / 100;
    const fv = r === 0 ? annual * n : annual * ((Math.pow(1 + r, n) - 1) / r);
    const contributions = annual * n;
    const taxSaved = Math.max(0, employeeAnnual) * n * (Math.max(0, taxPct) / 100);
    return { annual, fv, contributions, growth: fv - contributions, taxSaved };
  }, [employeeAnnual, employerAnnual, years, returnPct, taxPct]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Why the HSA is quietly powerful</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Few accounts let money come in tax-free, grow tax-free and leave tax-free — the HSA does all three when
            used for qualified medical costs. That makes it unusually valuable for two groups: employees in early
            law-deductible plans who can invest for decades, and pre-retirees who can stockpile it for medical costs
            in retirement, when healthcare spending peaks. The calculator models steady annual contributions; in
            practice, front-loading early in the year (January contributions compound longest) and letting the
            balance ride beats dribbling contributions in monthly where the plan allows.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Limits and eligibility to keep in mind</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>HDHP required:</strong> you must be covered by a qualifying high-deductible health plan and
              have no disqualifying other coverage (including most FSAs and spouse plans).
            </li>
            <li>
              <strong>Annual caps:</strong> IRS limits apply to the combined you-plus-employer total; excess
              contributions face penalties if not withdrawn.
            </li>
            <li>
              <strong>Age 55 catch-up:</strong> an extra $1,000 a year is allowed from 55 (both spouses need their
              own HSAs for their catch-ups).
            </li>
            <li>
              <strong>Medicare:</strong> contributions stop once enrolled in Medicare; invested balances remain
              available for tax-free medical withdrawals.
            </li>
          </ul>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="HSA Savings Calculator"
        url="https://calcora.website/hsa-calculator/"
        description="Project your Health Savings Account growth with your own and employer contributions, and estimate the income tax you save each year."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "HSA Savings Calculator", url: "https://calcora.website/hsa-calculator/" },
        ]}
      />
      <CalculatorShell
        title="HSA Savings Calculator"
        description="Project your Health Savings Account balance and estimate the income tax your contributions save."
        formula="Future value = annual contribution × [((1 + r)^n − 1) ÷ r], where r is the annual return and n is years. Estimated income-tax saving = your annual contribution × years × marginal tax rate."
        example="Contributing $3,000 a year yourself plus $1,000 from your employer at a 7% return for 20 years grows to about $164,000 ($80,000 contributed, about $84,000 of growth), and at a 22% tax bracket saves roughly $13,200 of income tax along the way."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "HSA Savings Calculator" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput id="hsa-emp" min={0} step={100} label="Your Annual Contribution ($)" prefix="$" value={employeeAnnual} onChange={setEmployeeAnnual} className={inputClass} />
          <NumberInput id="hsa-er" min={0} step={100} label="Employer Annual Contribution ($)" prefix="$" value={employerAnnual} onChange={setEmployerAnnual} className={inputClass} />
          <NumberInput id="hsa-years" min={0} max={50} step={1} label="Years to Grow" suffix=" yrs" value={years} onChange={setYears} className={inputClass} />
          <NumberInput id="hsa-return" min={0} max={20} step={0.25} label="Expected Annual Return (%)" suffix="%" value={returnPct} onChange={setReturnPct} className={inputClass} />
          <NumberInput id="hsa-tax" min={0} max={50} step={1} label="Marginal Tax Rate (%)" suffix="%" value={taxPct} onChange={setTaxPct} className={inputClass} />
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Projected Balance</p>
              <p className="text-2xl font-bold text-green">{money(results.fv)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Contributions</p>
              <p className="text-2xl font-bold text-navy">{money(results.contributions)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Investment Growth</p>
              <p className="text-2xl font-bold text-navy">{money(results.growth)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Est. Income Tax Saved</p>
              <p className="text-2xl font-bold text-navy">{money(results.taxSaved)}</p>
            </div>
          </div>
        </div>

        <AdSlot slotId="hsa-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

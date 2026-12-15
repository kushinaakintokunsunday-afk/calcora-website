"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "Roth vs traditional 401(k): which is better?",
    answer:
      "It comes down to tax rates. Contributions to a traditional 401(k) are pre-tax (you skip tax now, pay tax on withdrawals in retirement). Roth contributions are after-tax (you pay tax now, withdrawals in retirement are tax-free). If your retirement tax rate will be lower than today's, traditional usually wins; if it will be higher, Roth usually wins. Equal rates produce equal after-tax outcomes.",
  },
  {
    question: "How does this calculator compare them fairly?",
    answer:
      "It invests the same gross $6,000 a year either way. For the traditional side it taxes the full retirement balance at your retirement rate. For the Roth side it first removes today's tax from each contribution, then grows the net amount tax-free. Comparing after-tax values is the only apples-to-apples method.",
  },
  {
    question: "What if my tax bracket changes in retirement?",
    answer:
      "That is the whole decision. Early-career workers often face low brackets now and higher ones later, favoring Roth. Peak-earning years favor traditional deductions, especially if retirement income will be lower or you will move to a lower-tax state. Try both brackets in the calculator — a 2-point swing flips the winner in many scenarios.",
  },
  {
    question: "Can I do both?",
    answer:
      "Yes, and many do: contribute enough traditional to capture the full employer match and any deduction value, then direct additional savings to Roth. Splitting diversifies future tax exposure — part of your retirement income will be taxed, part will not — which is valuable when future tax law is uncertain.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter your contribution, years, return and tax brackets to compare after-tax outcomes.",
  },
];

const RELATED_TOOLS = [
  { href: "/401k-calculator/", label: "401(k) Calculator" },
  { href: "/retirement-calculator/", label: "Retirement Calculator" },
  { href: "/paycheck-calculator/", label: "Paycheck Calculator" },
];

export default function RothVsTraditionalPage() {
  const { money } = useMoney("roth-vs-traditional-calculator");
  const [annual, setAnnual] = useState(6000);
  const [years, setYears] = useState(30);
  const [returnPct, setReturnPct] = useState(7);
  const [currentTax, setCurrentTax] = useState(24);
  const [retireTax, setRetireTax] = useState(22);

  const results = useMemo(() => {
    const c = Math.max(0, annual);
    const n = Math.max(0, Math.round(years));
    const r = Math.max(0, returnPct) / 100;
    const factor = r === 0 ? n : (Math.pow(1 + r, n) - 1) / r;
    const preTaxBalance = c * factor;
    const traditional = preTaxBalance * (1 - Math.max(0, retireTax) / 100);
    const roth = c * (1 - Math.max(0, currentTax) / 100) * factor;
    return {
      preTaxBalance,
      traditional,
      roth,
      diff: Math.abs(traditional - roth),
      traditionalWins: traditional >= roth,
    };
  }, [annual, years, returnPct, currentTax, retireTax]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">The bracket comparison is the whole game</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Strip away the growth (identical on both sides), and the choice reduces to one question: is your tax
            rate today higher or lower than in retirement? At the defaults above — 24% now, 22% later — traditional
            wins by roughly $11,300 on $180,000 of contributions, because each dollar gets deducted at 24% and
            taxed at only 22% on the way out. Raise the retirement bracket to 32% and Roth wins by a wide margin
            instead. Salary trajectory, pension income, state taxes and current law all feed that single comparison.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Beyond the bracket: flexibility and heirs</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Required minimum distributions:</strong> traditional balances force taxable withdrawals from
              age 73–75; Roth 401(k)s and IRAs do not during the owner&apos;s lifetime.
            </li>
            <li>
              <strong>Tax-bracket management:</strong> Roth balances let you control taxable income in retirement —
              useful for Medicare premium tiers and capital-gains thresholds.
            </li>
            <li>
              <strong>Inheritance:</strong> heirs generally receive Roth funds income-tax-free (still subject to the
              10-year payout rule), while traditional inheritances are taxable income to them, often in peak earning
              years.
            </li>
          </ul>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="Roth vs Traditional 401(k) Calculator"
        url="https://calcora.website/roth-vs-traditional-calculator/"
        description="Compare Roth and traditional 401(k) contributions after tax at retirement, based on your current and expected future tax brackets."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Roth vs Traditional 401(k) Calculator", url: "https://calcora.website/roth-vs-traditional-calculator/" },
        ]}
      />
      <CalculatorShell
        title="Roth vs Traditional 401(k) Calculator"
        description="Compare Roth and traditional contributions after tax, based on your current and retirement tax brackets."
        formula="Pre-tax balance = annual contribution × [((1+r)^n − 1) ÷ r]. Traditional after-tax = balance × (1 − retirement tax rate). Roth after-tax = contribution × (1 − current tax rate) grown tax-free."
        example="Contributing $6,000 a year for 30 years at 7% grows a pre-tax balance of about $566,800. Taxed at 22% in retirement, traditional is worth about $442,100 after tax. Paying 24% tax on contributions now, Roth ends at about $430,700 — traditional wins by roughly $11,300 at these brackets. Swap the brackets to flip the result."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Roth vs Traditional 401(k) Calculator" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput id="roth-annual" min={0} step={250} label="Annual Contribution ($)" prefix="$" value={annual} onChange={setAnnual} className={inputClass} />
          <NumberInput id="roth-years" min={0} max={50} step={1} label="Years to Retirement" suffix=" yrs" value={years} onChange={setYears} className={inputClass} />
          <NumberInput id="roth-return" min={0} max={20} step={0.25} label="Expected Annual Return (%)" suffix="%" value={returnPct} onChange={setReturnPct} className={inputClass} />
          <NumberInput id="roth-cur" min={0} max={50} step={1} label="Current Tax Bracket (%)" suffix="%" value={currentTax} onChange={setCurrentTax} className={inputClass} />
          <NumberInput id="roth-ret" min={0} max={50} step={1} label="Retirement Tax Bracket (%)" suffix="%" value={retireTax} onChange={setRetireTax} className={inputClass} />
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results (after tax)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Traditional 401(k)</p>
              <p className="text-2xl font-bold text-navy">{money(results.traditional)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Roth 401(k)</p>
              <p className="text-2xl font-bold text-navy">{money(results.roth)}</p>
            </div>
          </div>
          <p className="text-base font-semibold text-green mt-4">
            {results.traditionalWins
              ? `Traditional leads by about ${money(results.diff)} after tax at these brackets.`
              : `Roth leads by about ${money(results.diff)} after tax at these brackets.`}
          </p>
          <p className="text-xs text-text-muted mt-2">
            Pre-tax balance before retirement tax: {money(results.preTaxBalance)}. Employer match is excluded — it is
            always pre-tax.
          </p>
        </div>

        <AdSlot slotId="roth-vs-traditional-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

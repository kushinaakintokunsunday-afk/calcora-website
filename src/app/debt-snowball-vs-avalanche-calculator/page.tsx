"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "What is the debt snowball method?",
    answer:
      "You pay the minimum on every debt, then throw every spare dollar at the smallest balance first. When that debt is gone, its payment rolls into the next smallest — the payment snowballs upward. Quick wins keep motivation high, which is why many people stick with it.",
  },
  {
    question: "What is the debt avalanche method?",
    answer:
      "Same structure, different target: spare dollars attack the highest interest rate first. Mathematically this minimizes total interest and usually shortens the payoff timeline, but the first debt cleared may take longer, which can feel less rewarding.",
  },
  {
    question: "How much does the method choice actually save?",
    answer:
      "With the defaults above ($10,800 across three debts at 9%, 19% and 24%, paying $430 a month total), avalanche saves roughly $528 of interest and finishes about a month sooner than snowball. The gap widens when balances and rates are more spread out, and shrinks when one debt dominates. Run your real debts — the honest answer is in your numbers.",
  },
  {
    question: "Which method should I choose?",
    answer:
      "If the interest difference is small (under a few hundred dollars), choose whichever you will actually follow — behavior beats math. Snowball suits people who need early wins to stay motivated; avalanche suits those who stay motivated by cost minimization. A hybrid (clear one tiny balance for momentum, then switch to highest-rate) is also legitimate.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter your debts and extra monthly payment to compare both strategies month by month.",
  },
];

const RELATED_TOOLS = [
  { href: "/debt-payoff-calculator/", label: "Debt Payoff Calculator" },
  { href: "/credit-card-payoff-calculator/", label: "Credit Card Payoff Calculator" },
  { href: "/dti-ratio-calculator/", label: "Debt-to-Income Calculator" },
];

interface Debt {
  balance: number;
  apr: number;
  min: number;
}

function simulateDebts(input: Debt[], extraMonthly: number, method: "snowball" | "avalanche") {
  const debts = input.map((d) => ({ ...d }));
  const budget = debts.reduce((sum, d) => sum + d.min, 0) + Math.max(0, extraMonthly);
  let months = 0;
  let totalInterest = 0;
  while (debts.some((d) => d.balance > 0.005) && months < 600) {
    for (const d of debts) {
      if (d.balance > 0) {
        const interest = d.balance * (d.apr / 100 / 12);
        d.balance += interest;
        totalInterest += interest;
      }
    }
    let spent = 0;
    for (const d of debts) {
      if (d.balance > 0) {
        const pay = Math.min(d.min, d.balance);
        d.balance -= pay;
        spent += pay;
      }
    }
    let remaining = budget - spent;
    if (remaining > 0) {
      const alive = debts.filter((d) => d.balance > 0.005);
      alive.sort((a, b) => (method === "snowball" ? a.balance - b.balance : b.apr - a.apr));
      for (const d of alive) {
        if (remaining <= 0) break;
        const pay = Math.min(remaining, d.balance);
        d.balance -= pay;
        remaining -= pay;
      }
    }
    months += 1;
  }
  return { months, totalInterest };
}

export default function DebtSnowballVsAvalanchePage() {
  const { money } = useMoney("debt-snowball-vs-avalanche-calculator");
  const [debts, setDebts] = useState<Debt[]>([
    { balance: 800, apr: 9, min: 30 },
    { balance: 3000, apr: 19, min: 60 },
    { balance: 7000, apr: 24, min: 140 },
  ]);
  const [extra, setExtra] = useState(200);

  const updateDebt = (index: number, field: keyof Debt, value: number) => {
    setDebts((prev) => prev.map((d, i) => (i === index ? { ...d, [field]: Math.max(0, value) } : d)));
  };

  const results = useMemo(() => {
    const snowball = simulateDebts(debts, extra, "snowball");
    const avalanche = simulateDebts(debts, extra, "avalanche");
    const totalBalance = debts.reduce((sum, d) => sum + Math.max(0, d.balance), 0);
    const budget = debts.reduce((sum, d) => sum + Math.max(0, d.min), 0) + Math.max(0, extra);
    return { snowball, avalanche, totalBalance, budget };
  }, [debts, extra]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";
  const labels = ["Debt 1 (smallest)", "Debt 2", "Debt 3 (largest)"];

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Motivation vs mathematics</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            The avalanche always wins on pure cost — that is arithmetic, not opinion. The snowball wins on adherence
            for many people because clearing a whole debt early delivers a visible reward that sustains months of
            discipline. Research on behavior consistently finds small victories improve follow-through. If the
            interest gap between methods is a few hundred dollars, buying motivation with it is often the smart
            trade. If it is thousands, fund the avalanche. Be honest about which risk — quitting or overpaying —
            is bigger for you.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">How the simulation works</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>Every debt receives its minimum payment each month (never below what you entered).</li>
            <li>All remaining budget — your extra payment plus freed-up minimums — attacks the target debt.</li>
            <li>Snowball targets the smallest current balance; avalanche targets the highest APR.</li>
            <li>Interest accrues monthly at APR ÷ 12 until each balance reaches zero.</li>
          </ul>
        </div>
      </section>
    </>
  );

  const savings = results.snowball.totalInterest - results.avalanche.totalInterest;

  return (
    <>
      <WebApplicationSchema
        name="Debt Snowball vs Avalanche Calculator"
        url="https://calcora.website/debt-snowball-vs-avalanche-calculator/"
        description="Simulate snowball and avalanche payoff strategies on your actual debts and compare months to debt-free and total interest paid."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Debt Snowball vs Avalanche Calculator", url: "https://calcora.website/debt-snowball-vs-avalanche-calculator/" },
        ]}
      />
      <CalculatorShell
        title="Debt Snowball vs Avalanche Calculator"
        description="Simulate both payoff strategies on your debts and compare months to debt-free and total interest."
        formula="Each month: interest accrues at APR÷12, minimums are paid on all debts, then all remaining budget attacks the target (smallest balance for snowball, highest APR for avalanche)."
        example="With $800 at 9%, $3,000 at 19% and $7,000 at 24%, paying minimums plus $200 extra ($430/month total): snowball clears everything in 35 months with about $4,091 of interest; avalanche finishes in 34 months with about $3,563 — saving roughly $528."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Debt Snowball vs Avalanche Calculator" }]}
      >
        {debts.map((debt, i) => (
          <div key={i} className="mb-6">
            <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-3">{labels[i] ?? `Debt ${i + 1}`}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <NumberInput
                id={`ds-bal-${i}`}
                min={0}
                step={100}
                label="Balance ($)"
                prefix="$"
                value={debt.balance}
                onChange={(v) => updateDebt(i, "balance", v)}
                className={inputClass}
              />
              <NumberInput
                id={`ds-apr-${i}`}
                min={0}
                max={60}
                step={0.1}
                label="APR (%)"
                suffix="%"
                value={debt.apr}
                onChange={(v) => updateDebt(i, "apr", v)}
                className={inputClass}
              />
              <NumberInput
                id={`ds-min-${i}`}
                min={0}
                step={5}
                label="Minimum Payment ($/mo)"
                prefix="$"
                value={debt.min}
                onChange={(v) => updateDebt(i, "min", v)}
                className={inputClass}
              />
            </div>
          </div>
        ))}

        <div className="mb-8 max-w-sm">
          <NumberInput
            id="ds-extra"
            min={0}
            step={25}
            label="Extra Monthly Payment ($)"
            prefix="$"
            value={extra}
            onChange={setExtra}
            className={inputClass}
          />
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="overflow-x-auto rounded-lg border border-border bg-white mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface border-b border-border">
                  <th className="px-4 py-3 text-left font-medium text-text-primary">Strategy</th>
                  <th className="px-4 py-3 text-right font-medium text-text-primary">Debt-Free In</th>
                  <th className="px-4 py-3 text-right font-medium text-text-primary">Total Interest</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border hover:bg-surface/50">
                  <td className="px-4 py-2.5 text-text-primary">Snowball (smallest first)</td>
                  <td className="px-4 py-2.5 text-right text-text-primary">{results.snowball.months} months</td>
                  <td className="px-4 py-2.5 text-right text-text-secondary">{money(results.snowball.totalInterest)}</td>
                </tr>
                <tr className="hover:bg-surface/50">
                  <td className="px-4 py-2.5 text-text-primary font-semibold">Avalanche (highest rate first)</td>
                  <td className="px-4 py-2.5 text-right text-text-primary font-semibold">{results.avalanche.months} months</td>
                  <td className="px-4 py-2.5 text-right text-green font-semibold">{money(results.avalanche.totalInterest)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-base font-semibold text-green">
            {savings > 0.5
              ? `Avalanche saves about ${money(savings)} in interest${
                  results.snowball.months !== results.avalanche.months
                    ? ` and finishes ${Math.abs(results.snowball.months - results.avalanche.months)} month(s) sooner.`
                    : "."
                }`
              : "Both methods cost about the same interest with these debts — pick the one you will stick with."}
          </p>
          <p className="text-xs text-text-muted mt-2">
            Total debt {money(results.totalBalance)} · monthly budget {money(results.budget)} (minimums + extra).
          </p>
        </div>

        <AdSlot slotId="debt-snowball-vs-avalanche-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

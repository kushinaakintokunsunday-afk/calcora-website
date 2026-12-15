"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "What is the best age to claim Social Security?",
    answer:
      "There is no single best age — it depends on health, longevity, other income and whether a spouse's benefit matters. Claiming at 62 reduces the benefit permanently (by about 30% for those with a full retirement age of 67). Waiting to 70 increases it by 24% over the full-retirement amount. The break-even age between 62 and 70 is typically the late 70s to early 80s.",
  },
  {
    question: "How much is my benefit reduced if I claim at 62?",
    answer:
      "For someone with a full retirement age of 67, claiming at 62 reduces the monthly benefit by 30%: 5/9 of 1% per month for the first 36 months early, then 5/12 of 1% per month after that. On a $2,000 full-retirement benefit that is $1,400 a month at 62 — and the reduction is permanent (subject to limited cost-of-living adjustments after claiming).",
  },
  {
    question: "How much more do I get by waiting to 70?",
    answer:
      "Delaying past full retirement age earns delayed retirement credits of 2/3 of 1% per month — 8% per year — up to age 70. Waiting from 67 to 70 raises the benefit by 24%: $2,000 becomes $2,480 a month. Waiting also grows any survivor benefit a spouse may later claim on your record.",
  },
  {
    question: "Does this calculator include cost-of-living adjustments?",
    answer:
      "No. Benefits are compared in today's dollars without COLA. In reality annual cost-of-living adjustments have averaged roughly 2–3% over recent decades, which modestly favors delaying because adjustments compound on a larger base. Treat the cumulative totals to age 85 as a framework, then check your actual statement at ssa.gov for your personalized estimate.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter your estimated full-retirement benefit to compare claiming ages instantly.",
  },
];

const RELATED_TOOLS = [
  { href: "/retirement-calculator/", label: "Retirement Calculator" },
  { href: "/401k-calculator/", label: "401(k) Calculator" },
  { href: "/paycheck-calculator/", label: "Paycheck Calculator" },
];

function benefitFactor(claimAge: number): number {
  const FRA = 67;
  if (claimAge < FRA) {
    const monthsEarly = (FRA - claimAge) * 12;
    const first36 = Math.min(monthsEarly, 36);
    const rest = Math.max(0, monthsEarly - 36);
    return 1 - (first36 * ((5 / 9) / 100) + rest * ((5 / 12) / 100));
  }
  return 1 + 0.08 * (claimAge - FRA);
}

export default function SocialSecurityPage() {
  const { money } = useMoney("social-security-calculator");
  const [pia, setPia] = useState(2000);
  const [claimAge, setClaimAge] = useState(67);

  const results = useMemo(() => {
    const age = Math.max(62, Math.min(70, Math.round(claimAge)));
    const base = Math.max(0, pia);
    const monthlyAt = (a: number) => base * benefitFactor(a);
    const cumTo85 = (a: number) => monthlyAt(a) * Math.max(0, 85 - a) * 12;
    return {
      age,
      monthlyChosen: monthlyAt(age),
      monthly62: monthlyAt(62),
      monthly70: monthlyAt(70),
      cumChosen: cumTo85(age),
      cum62: cumTo85(62),
      cum70: cumTo85(70),
    };
  }, [pia, claimAge]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">The survivor-benefit argument for delaying</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            For married couples, the higher earner delaying to 70 does more than raise their own check: if they die
            first, the surviving spouse generally steps up to the larger delayed benefit. Because women on average
            outlive men and often have smaller individual benefits, that survivor step-up is one of the most valuable
            household protections available — far beyond the break-even arithmetic for the individual. Singles in
            poor health face the opposite math and may rationally claim at 62.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Break-even ages in plain terms</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Waiting trades checks now for larger checks later. With a $2,000 full-retirement benefit, claiming at 62
            pays $1,400 a month — the extra $600 a month from waiting to 67 takes until roughly age 79–80 to repay
            the forgone payments, and every year lived beyond that is bonus income for life, protected against
            inflation by COLA. Waiting to 70 ($2,480) breaks even against 62 in the early 80s. If longevity runs in
            your family, delay leans strongly favorable; if health is poor, early claiming is often correct.
          </p>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="Social Security Claiming Calculator"
        url="https://calcora.website/social-security-calculator/"
        description="Compare monthly Social Security benefits at claim ages 62 to 70 and the total collected by age 85, using standard early and delayed adjustments."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Social Security Claiming Calculator", url: "https://calcora.website/social-security-calculator/" },
        ]}
      />
      <CalculatorShell
        title="Social Security Claiming Calculator"
        description="Compare monthly benefits at ages 62 to 70 and total benefits collected by age 85."
        formula="Full retirement age 67 assumed. Claiming early: −5/9% per month for the first 36 months, −5/12% per month after. Delaying past 67: +8% per year to age 70. Cumulative to 85 excludes cost-of-living adjustments."
        example="With a $2,000 benefit at full retirement age (67): claiming at 62 pays $1,400 a month and about $386,400 by age 85; at 67 it pays $2,000 and about $432,000; at 70 it pays $2,480 and about $446,400. Enter your own estimated benefit to compare."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Social Security Claiming Calculator" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput id="ss-pia" min={0} step={50} label="Benefit at Full Retirement Age 67 ($/mo)" prefix="$" value={pia} onChange={setPia} className={inputClass} />
          <NumberInput id="ss-age" min={62} max={70} step={1} label="Claiming Age" suffix=" yrs" value={claimAge} onChange={setClaimAge} className={inputClass} />
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Monthly at {results.age}</p>
              <p className="text-2xl font-bold text-green">{money(results.monthlyChosen)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Monthly at 62</p>
              <p className="text-2xl font-bold text-navy">{money(results.monthly62)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Monthly at 70</p>
              <p className="text-2xl font-bold text-navy">{money(results.monthly70)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Collected by 85 (at {results.age})</p>
              <p className="text-2xl font-bold text-navy">{money(results.cumChosen)}</p>
            </div>
          </div>
          <p className="text-xs text-text-muted mt-3">
            Cumulative to age 85: claim at 62 ≈ {money(results.cum62)} · at 70 ≈ {money(results.cum70)}. Excludes
            cost-of-living adjustments.
          </p>
        </div>

        <AdSlot slotId="social-security-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

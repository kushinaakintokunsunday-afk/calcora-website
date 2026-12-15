"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "How does this rent vs buy calculator work?",
    answer:
      "It compares unrecoverable costs over your chosen time horizon. Renting costs you every rent dollar. Buying costs you mortgage interest, property tax, insurance, maintenance and closing costs, plus the investment growth your down payment gives up — minus home price appreciation, which you keep. The lower unrecoverable cost wins.",
  },
  {
    question: "What time horizon should I use?",
    answer:
      "Use the period you realistically expect to stay in the home. Buying almost always looks better over 7–10 years because closing costs and the opportunity cost of the down payment need time to recoup. Over two or three years, renting usually wins unless appreciation is exceptional.",
  },
  {
    question: "Why does appreciation count against the cost of buying?",
    answer:
      "Appreciation is money you keep when you sell, so it offsets the interest and carrying costs you paid along the way. At 3% annual appreciation on a $400,000 home over seven years that credit is roughly $92,000. If you assume 0% appreciation, buying looks considerably worse — which is the honest risk to test.",
  },
  {
    question: "What does the model leave out?",
    answer:
      "Monthly cash-flow differences. In reality the renter may save (or spend) the gap between rent and the mortgage payment, and both sides face tax effects (mortgage interest deduction, capital gains on a primary home). Change the appreciation and investment-return inputs to stress-test the answer rather than trusting one scenario.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Adjust every assumption and compare renting versus buying over your horizon instantly.",
  },
];

const RELATED_TOOLS = [
  { href: "/mortgage-calculator/", label: "Mortgage Calculator" },
  { href: "/down-payment-calculator/", label: "Down Payment Calculator" },
  { href: "/mortgage-payoff-calculator/", label: "Mortgage Payoff Calculator" },
  { href: "/debt-payoff-calculator/", label: "Debt Payoff Calculator" },
];

function pmt(principal: number, annualRatePct: number, months: number) {
  const r = annualRatePct / 100 / 12;
  if (months <= 0) return 0;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export default function RentVsBuyPage() {
  const { money } = useMoney("rent-vs-buy-calculator");
  const [price, setPrice] = useState(400000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [rent, setRent] = useState(2000);
  const [rentGrowth, setRentGrowth] = useState(3);
  const [appreciation, setAppreciation] = useState(3);
  const [investReturn, setInvestReturn] = useState(7);
  const [horizon, setHorizon] = useState(7);

  const results = useMemo(() => {
    const safePrice = Math.max(0, price);
    const pct = Math.max(0, Math.min(100, downPct));
    const dp = (safePrice * pct) / 100;
    const loan = safePrice - dp;
    const H = Math.max(1, Math.round(horizon));
    const months = 360;
    const pay = pmt(loan, Math.max(0, rate), months);
    const r = Math.max(0, rate) / 100 / 12;
    let balance = loan;
    let interestH = 0;
    for (let m = 0; m < H * 12; m++) {
      if (balance <= 0) break;
      const i = balance * r;
      interestH += i;
      balance -= Math.min(pay - i, balance);
    }
    const appreciationGain = safePrice * (Math.pow(1 + appreciation / 100, H) - 1);
    const carrying = safePrice * (0.011 + 0.0035 + 0.01) * H;
    const closing = safePrice * 0.02;
    const oppCost = dp * (Math.pow(1 + investReturn / 100, H) - 1);
    const buyCost = interestH + carrying + closing - appreciationGain + oppCost;
    let rentTotal = 0;
    for (let y = 0; y < H; y++) rentTotal += rent * Math.pow(1 + rentGrowth / 100, y) * 12;
    return {
      monthlyPI: pay,
      interestH,
      carrying,
      closing,
      appreciationGain,
      oppCost,
      buyCost,
      rentTotal,
      diff: rentTotal - buyCost,
      buyCheaper: buyCost < rentTotal,
    };
  }, [price, downPct, rate, rent, rentGrowth, appreciation, investReturn, horizon]);

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">How to read the comparison</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Principal payments are not a cost in this model — they are forced savings that return as equity when
            you sell. What never comes back is interest, taxes, insurance, maintenance, closing costs and the
            investment growth your down payment would have earned. Rent has the opposite profile: every dollar is
            gone, but nothing else is tied up. Comparing those two unrecoverable totals is the cleanest apples-to-
            apples frame, and it is sensitive mainly to three assumptions: appreciation, investment return and how
            long you stay.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Assumptions built into this calculator</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Carrying costs:</strong> property tax 1.1% of price per year, insurance 0.35%, maintenance
              1% — adjust mentally for your market (tax-heavy states run higher).
            </li>
            <li>
              <strong>Closing costs:</strong> 2% of price when buying; selling costs are not charged separately.
            </li>
            <li>
              <strong>Monthly cash-flow gaps are ignored:</strong> if PITI exceeds rent, a renter could invest the
              difference — test this by raising the investment return input.
            </li>
            <li>
              <strong>Taxes:</strong> mortgage interest deductions and capital-gains exclusions are excluded; for
              high-income households they can tip a close result.
            </li>
          </ul>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="Rent vs Buy Calculator"
        url="https://calcora.website/rent-vs-buy-calculator/"
        description="Compare the true cost of renting versus buying over any time horizon, including appreciation, down payment opportunity cost and rent growth."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Rent vs Buy Calculator", url: "https://calcora.website/rent-vs-buy-calculator/" },
        ]}
      />
      <CalculatorShell
        title="Rent vs Buy Calculator"
        description="Compare the true cost of renting versus buying over any horizon — interest, taxes, upkeep and appreciation included."
        formula="Buy cost = interest + carrying costs + closing − appreciation + down-payment opportunity cost. Rent cost = total rent paid over the horizon (growing at your rent-growth rate)."
        example="At the defaults ($400,000 home, 20% down, 6.5% rate, $2,000 rent growing 3%, 3% appreciation, 7% investment return, 7-year horizon): buying costs about $172,300 in unrecoverable expenses versus about $183,900 in rent — buying is cheaper by roughly $11,600. Try 0% appreciation or a 3-year horizon to see the answer flip."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Rent vs Buy Calculator" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput id="rvb-price" min={0} step={5000} label="Home Price ($)" prefix="$" value={price} onChange={setPrice} className={inputClass} />
          <NumberInput id="rvb-down" min={0} max={100} step={1} label="Down Payment (%)" suffix="%" value={downPct} onChange={setDownPct} className={inputClass} />
          <NumberInput id="rvb-rate" min={0} max={30} step={0.1} label="Mortgage Rate (%)" suffix="%" value={rate} onChange={setRate} className={inputClass} />
          <NumberInput id="rvb-rent" min={0} step={50} label="Monthly Rent ($)" prefix="$" value={rent} onChange={setRent} className={inputClass} />
          <NumberInput id="rvb-rentg" min={-5} max={15} step={0.25} label="Rent Growth (%/yr)" suffix="%" value={rentGrowth} onChange={setRentGrowth} className={inputClass} />
          <NumberInput id="rvb-app" min={-5} max={15} step={0.25} label="Home Appreciation (%/yr)" suffix="%" value={appreciation} onChange={setAppreciation} className={inputClass} />
          <NumberInput id="rvb-inv" min={0} max={20} step={0.25} label="Investment Return (%/yr)" suffix="%" value={investReturn} onChange={setInvestReturn} className={inputClass} />
          <NumberInput id="rvb-horizon" min={1} max={30} step={1} label="Time Horizon (years)" suffix=" yrs" value={horizon} onChange={setHorizon} className={inputClass} />
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Cost of Renting</p>
              <p className="text-2xl font-bold text-navy">{money(results.rentTotal)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Cost of Buying (unrecoverable)</p>
              <p className="text-2xl font-bold text-navy">{money(results.buyCost)}</p>
            </div>
          </div>
          <p className="text-base font-semibold text-green mt-4">
            {results.buyCheaper
              ? `Buying costs about ${money(Math.abs(results.diff))} less over your horizon.`
              : `Renting costs about ${money(Math.abs(results.diff))} less over your horizon.`}
          </p>
          <p className="text-xs text-text-muted mt-2">
            Buying breakdown: interest {money(results.interestH)} + tax/insurance/maintenance {money(results.carrying)}{" "}
            + closing {money(results.closing)} − appreciation {money(results.appreciationGain)} + down-payment
            opportunity cost {money(results.oppCost)}. Monthly P&amp;I at these inputs: {money(results.monthlyPI)}.
          </p>
        </div>

        <AdSlot slotId="rent-vs-buy-calculator-mid" className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

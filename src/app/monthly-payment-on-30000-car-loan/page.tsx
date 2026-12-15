"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { downloadCSV } from "@/lib/utils";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const FAQS = [
  {
    question: "What is the monthly payment on a $30,000 car loan?",
    answer:
      "With $3,000 down (10%), an 8% APR and a 60-month term, financing $27,000 costs about $547 per month with roughly $5,848 of total interest. With nothing down, the payment on the full $30,000 is about $608 a month at the same rate and term. Your APR depends mainly on your credit score and the lender.",
  },
  {
    question: "How long a term should I take on a car loan?",
    answer:
      "Shorter terms cost far less: on $27,000 at 8%, 48 months costs about $659 a month and $4,642 of interest, while 72 months drops the payment to about $474 but raises interest to roughly $7,086. Long terms also risk owing more than the car is worth (negative equity) because depreciation is fastest early on.",
  },
  {
    question: "What does the $30,000 payment include?",
    answer:
      "The payment shown here is principal and interest on the auto loan only. Sales tax (often added to the amount financed), registration, insurance and fuel are separate. Budget insurance especially carefully for younger drivers and new cars, where premiums can rival the loan payment itself.",
  },
  {
    question: "Dealer financing or a pre-approved loan?",
    answer:
      "Get pre-approved by your bank or credit union before visiting the dealer. A pre-approval caps the rate you will accept and turns you into a cash buyer in negotiation. Dealers sometimes beat the rate with manufacturer-subvented offers — but only on specific models, and the discount should never be taken instead of negotiating the out-the-door price.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Adjust price, down payment, APR and term to see the payment and balance-by-year view instantly.",
  },
];

const RELATED_TOOLS = [
  { href: "/auto-loan-calculator/", label: "Auto Loan Calculator" },
  { href: "/car-affordability-calculator/", label: "Car Affordability Calculator" },
  { href: "/emi-calculator/", label: "EMI Calculator" },
  { href: "/loan-payment-on-20000/", label: "Loan Payment on $20,000" },
];

const TERM_OPTIONS = [36, 48, 60, 72, 84];

function pmt(principal: number, annualRatePct: number, months: number) {
  const r = annualRatePct / 100 / 12;
  if (months <= 0) return 0;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export default function MonthlyPaymentCar30000Page() {
  const { money } = useMoney("monthly-payment-on-30000-car-loan");
  const [price, setPrice] = useState(30000);
  const [down, setDown] = useState(3000);
  const [apr, setApr] = useState(8);
  const [termMonths, setTermMonths] = useState(60);

  const results = useMemo(() => {
    const safePrice = Math.max(0, price);
    const safeDown = Math.min(Math.max(0, down), safePrice);
    const principal = safePrice - safeDown;
    const rate = Math.max(0, apr);
    const monthly = pmt(principal, rate, termMonths);
    const totalInterest = monthly * termMonths - principal;
    const byTerm = TERM_OPTIONS.map((months) => {
      const m = pmt(principal, rate, months);
      return { months, monthly: m, totalInterest: m * months - principal };
    });
    const r = rate / 100 / 12;
    const yearly: { year: number; interestPaid: number; endingBalance: number }[] = [];
    let balance = principal;
    const fullYears = Math.ceil(termMonths / 12);
    for (let year = 1; year <= fullYears; year++) {
      let yearlyInterest = 0;
      for (let month = 0; month < 12; month++) {
        if (balance <= 0.005) break;
        const interestPayment = balance * r;
        const principalPayment = Math.min(monthly - interestPayment, balance);
        yearlyInterest += interestPayment;
        balance -= principalPayment;
      }
      if (balance < 0.01) balance = 0;
      yearly.push({ year, interestPaid: yearlyInterest, endingBalance: balance });
    }
    return { principal, monthly, totalInterest, totalPaid: monthly * termMonths, byTerm, yearly };
  }, [price, down, apr, termMonths]);

  const handleDownload = () => {
    downloadCSV(
      "monthly-payment-on-30000-car-loan-balance.csv",
      ["Year", "Interest Paid", "Ending Balance"],
      results.yearly.map((row) => [row.year, row.interestPaid.toFixed(2), row.endingBalance.toFixed(2)])
    );
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">The term is the expensive lever</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            On a $27,000 financed balance at 8%, moving from 60 to 72 months cuts the payment from about $547 to
            about $474 — but adds roughly $1,240 of interest and a year of payments. The payment looks friendlier
            while the total cost quietly grows, and you spend an extra year owing money on a depreciating asset.
            If the 60-month payment is tight, a cheaper car usually beats a longer term.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Depreciation versus the balance owed</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            A new car typically loses around 20% of its value in the first year. Amortization is front-loaded with
            interest, so in year one you repay principal slowly while the car loses value quickly — the classic
            underwater (negative equity) trap, especially with little or nothing down on a long term. The
            balance-by-year table above is the loan side of that race; keep the balance falling faster than the car
            depreciates by putting money down and choosing the shortest term you can comfortably afford.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">The cost that is not in the loan</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Insurance:</strong> comprehensive cover on a new car can run $150–$300 a month depending on
              age, location and record.
            </li>
            <li>
              <strong>Tax and fees:</strong> sales tax is often financed too, raising the payment on the full
              out-the-door price rather than the sticker price.
            </li>
            <li>
              <strong>Running costs:</strong> fuel, maintenance, tires and parking routinely add several hundred
              dollars a month. A common affordability guardrail is total car costs (payment, insurance, fuel,
              maintenance) below about 15–20% of take-home pay.
            </li>
          </ul>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="Monthly Payment on a $30,000 Car Loan"
        url="https://calcora.website/monthly-payment-on-30000-car-loan/"
        description="Monthly payment and total interest on a $30,000 car loan, with down payment, APR and term inputs and a balance-by-year view."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Monthly Payment on a $30,000 Car Loan", url: "https://calcora.website/monthly-payment-on-30000-car-loan/" },
        ]}
      />
      <CalculatorShell
        title="Monthly Payment on a $30,000 Car Loan"
        description="Monthly payment and total interest on a $30,000 car loan with your down payment, APR and term."
        formula="Monthly payment = P × r(1+r)^n / ((1+r)^n − 1), where P is the amount financed after your down payment, r is the monthly APR, and n is the term in months."
        example="A $30,000 car with $3,000 down at 8% APR over 60 months finances $27,000 and costs about $547 per month, with roughly $5,848 of total interest. At 72 months the payment falls to about $474 but interest rises to roughly $7,086."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Monthly Payment on a $30,000 Car Loan" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput
            id="car30-price"
            min={0}
            step={500}
            label="Car Price ($)"
            prefix="$"
            value={price}
            onChange={setPrice}
            className={inputClass}
          />
          <NumberInput
            id="car30-down"
            min={0}
            step={250}
            label="Down Payment ($)"
            prefix="$"
            value={down}
            onChange={setDown}
            className={inputClass}
          />
          <NumberInput
            id="car30-apr"
            min={0}
            max={40}
            step={0.1}
            label="APR (%)"
            suffix="%"
            value={apr}
            onChange={setApr}
            className={inputClass}
          />
          <div>
            <label htmlFor="car30-term" className="block text-sm font-medium text-text-primary mb-1">
              Term (months)
            </label>
            <select
              id="car30-term"
              value={termMonths}
              onChange={(e) => setTermMonths(parseInt(e.target.value))}
              className={inputClass}
            >
              {TERM_OPTIONS.map((m) => (
                <option key={m} value={m}>
                  {m} months
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Amount Financed</p>
              <p className="text-2xl font-bold text-navy">{money(results.principal)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Monthly Payment</p>
              <p className="text-2xl font-bold text-green">{money(results.monthly)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Interest</p>
              <p className="text-2xl font-bold text-navy">{money(results.totalInterest)}</p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="px-4 py-3 text-left font-medium text-text-primary">Term</th>
                <th className="px-4 py-3 text-right font-medium text-text-primary">Monthly Payment</th>
                <th className="px-4 py-3 text-right font-medium text-text-primary">Total Interest</th>
              </tr>
            </thead>
            <tbody>
              {results.byTerm.map((row) => (
                <tr key={row.months} className="border-b border-border last:border-0 hover:bg-surface/50">
                  <td className="px-4 py-2.5 text-text-primary">{row.months} months</td>
                  <td className="px-4 py-2.5 text-right text-text-primary">{money(row.monthly)}</td>
                  <td className="px-4 py-2.5 text-right text-text-secondary">{money(row.totalInterest)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AdSlot slotId="monthly-payment-on-30000-car-loan-mid" className="my-8" />

        {results.yearly.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-navy">Balance by Year</h2>
              <button
                type="button"
                onClick={handleDownload}
                className="text-sm text-green hover:text-green-dark font-medium"
              >
                Download CSV
              </button>
            </div>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface border-b border-border">
                    <th className="px-4 py-3 text-left font-medium text-text-primary">Year</th>
                    <th className="px-4 py-3 text-right font-medium text-text-primary">Interest Paid</th>
                    <th className="px-4 py-3 text-right font-medium text-text-primary">Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {results.yearly.map((row) => (
                    <tr key={row.year} className="border-b border-border last:border-0 hover:bg-surface/50">
                      <td className="px-4 py-2.5 text-text-primary">{row.year}</td>
                      <td className="px-4 py-2.5 text-right text-text-secondary">{money(row.interestPaid)}</td>
                      <td className="px-4 py-2.5 text-right text-text-primary">{money(row.endingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {extraSections}
      </CalculatorShell>
    </>
  );
}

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
    question: "What is the monthly payment on a $20,000 loan?",
    answer:
      "At 8% APR over 36 months, a $20,000 loan costs about $627 per month with roughly $2,562 of total interest. Stretching to 60 months lowers the payment to about $406 but raises total interest to roughly $4,333. The rate and term you qualify for matter more than small differences in the amount.",
  },
  {
    question: "What APR will I get on a $20,000 personal loan?",
    answer:
      "Personal loan APRs vary widely with credit history, lender and term — typically from around 7% for excellent credit to well above 20% for weaker profiles. Origination fees (often 1–8% of the loan) are commonly deducted from the proceeds or rolled into the balance, so compare the APR, which includes fees, not just the note rate.",
  },
  {
    question: "Should I take a 36-month or 60-month term?",
    answer:
      "A 36-month term costs much less overall: at 8% on $20,000 you pay about $1,771 less interest than with 60 months, and the debt is gone two years sooner. Choose the longer term only if the shorter payment would strain your budget — a missed payment hurts your credit far more than extra interest does.",
  },
  {
    question: "What people typically borrow $20,000 for",
    answer:
      "Common uses include debt consolidation, home repairs, a used car, medical bills and wedding or relocation costs. Consolidation only helps if the new APR is genuinely below your card rates and the term does not stretch so long that total interest rises — run both scenarios before signing.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Adjust the amount, APR and term to see payments and a balance-by-year table instantly.",
  },
];

const RELATED_TOOLS = [
  { href: "/personal-loan-calculator/", label: "Personal Loan Calculator" },
  { href: "/emi-calculator/", label: "EMI Calculator" },
  { href: "/loan-comparison-calculator/", label: "Loan Comparison Calculator" },
  { href: "/simple-interest-calculator/", label: "Simple Interest Calculator" },
];

const TERM_OPTIONS = [12, 24, 36, 48, 60, 72];

function pmt(principal: number, annualRatePct: number, months: number) {
  const r = annualRatePct / 100 / 12;
  if (months <= 0) return 0;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export default function LoanPaymentOn20000Page() {
  const { money } = useMoney("loan-payment-on-20000");
  const [amount, setAmount] = useState(20000);
  const [apr, setApr] = useState(8);
  const [termMonths, setTermMonths] = useState(36);

  const results = useMemo(() => {
    const principal = Math.max(0, amount);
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
    return { monthly, totalInterest, totalPaid: monthly * termMonths, byTerm, yearly };
  }, [amount, apr, termMonths]);

  const handleDownload = () => {
    downloadCSV(
      "loan-payment-on-20000-balance.csv",
      ["Year", "Interest Paid", "Ending Balance"],
      results.yearly.map((row) => [row.year, row.interestPaid.toFixed(2), row.endingBalance.toFixed(2)])
    );
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  const extraSections: ReactNode = (
    <>
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">APR is not the interest rate</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            The APR folds origination fees and other charges into the rate, so it is always the honest comparison
            number between lenders. A 10% note rate with a 6% origination fee on $20,000 can carry an APR near
            14% over a three-year term — and you receive $18,800 net while repaying $20,000 plus interest. Always
            ask for the APR and the total cost of credit on the loan estimate, and compare those two lines across
            lenders before choosing.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-navy mb-3">Why three years is the usual choice</h2>
        <div className="rounded-lg bg-surface border border-border p-4 text-sm text-secondary leading-relaxed">
          <p>
            Personal-loan guidance usually lands on three to five years. At 8% on $20,000, a 36-month term costs
            about $627 a month and $2,562 in interest; 60 months drops the payment to about $406 but adds roughly
            $1,771 of interest and two extra years of payments. The longer term only wins if the shorter payment
            would force you onto credit cards at far higher rates — liquidity first, efficiency second.
          </p>
        </div>
      </section>
    </>
  );

  return (
    <>
      <WebApplicationSchema
        name="Loan Payment on $20,000"
        url="https://calcora.website/loan-payment-on-20000/"
        description="Monthly payment and total interest on a $20,000 loan at any APR and term, with a balance-by-year view of what you would owe."
      />
      <FAQSchema faqs={FAQS} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Loan Payment on $20,000", url: "https://calcora.website/loan-payment-on-20000/" },
        ]}
      />
      <CalculatorShell
        title="Loan Payment on $20,000"
        description="Monthly payment and total interest on a $20,000 loan at any APR and term, with a balance-by-year view."
        formula="Monthly payment = P × r(1+r)^n / ((1+r)^n − 1), where P is the amount borrowed, r is the monthly rate (APR ÷ 12), and n is the term in months."
        example="A $20,000 loan at 8% APR over 36 months costs about $627 per month, with roughly $2,562 of total interest. Over 60 months the payment falls to about $406, but total interest rises to roughly $4,333."
        faqs={FAQS}
        relatedTools={RELATED_TOOLS}
        breadcrumbs={[{ label: "Loan Payment on $20,000" }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput
            id="lp20-amount"
            min={0}
            step={500}
            label="Loan Amount ($)"
            prefix="$"
            value={amount}
            onChange={setAmount}
            className={inputClass}
          />
          <NumberInput
            id="lp20-apr"
            min={0}
            max={60}
            step={0.1}
            label="APR (%)"
            suffix="%"
            value={apr}
            onChange={setApr}
            className={inputClass}
          />
          <div>
            <label htmlFor="lp20-term" className="block text-sm font-medium text-text-primary mb-1">
              Term (months)
            </label>
            <select
              id="lp20-term"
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
              <p className="text-sm text-text-secondary">Monthly Payment</p>
              <p className="text-2xl font-bold text-green">{money(results.monthly)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Interest</p>
              <p className="text-2xl font-bold text-navy">{money(results.totalInterest)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Total Paid</p>
              <p className="text-2xl font-bold text-navy">{money(results.totalPaid)}</p>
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

        <AdSlot slotId="loan-payment-on-20000-mid" className="my-8" />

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

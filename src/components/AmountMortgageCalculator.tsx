"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { downloadCSV } from "@/lib/utils";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

const TERMS = [15, 20, 30];

export interface AmountMortgageCalculatorProps {
  slug: string;
  title: string;
  description: string;
  formula: string;
  example: string;
  faqs: { question: string; answer: string }[];
  relatedTools: { href: string; label: string }[];
  breadcrumbLabel: string;
  defaultLoan: number;
  extraSections?: ReactNode;
}

function monthlyPayment(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export function AmountMortgageCalculator({
  slug,
  title,
  description,
  formula,
  example,
  faqs,
  relatedTools,
  breadcrumbLabel,
  defaultLoan,
  extraSections,
}: AmountMortgageCalculatorProps) {
  const { money } = useMoney(slug);
  const [loanAmount, setLoanAmount] = useState(defaultLoan);
  const [interestRate, setInterestRate] = useState(6.5);
  const [termYears, setTermYears] = useState(30);

  const results = useMemo(() => {
    const principal = Math.max(0, loanAmount);
    const rate = Math.max(0, interestRate);
    const monthly = monthlyPayment(principal, rate, termYears);
    const totalPaid = monthly * termYears * 12;
    const totalInterest = totalPaid - principal;

    const byTerm = TERMS.map((years) => {
      const m = monthlyPayment(principal, rate, years);
      return { years, monthly: m, totalInterest: m * years * 12 - principal };
    });

    const r = rate / 100 / 12;
    const yearly: { year: number; principalPaid: number; interestPaid: number; endingBalance: number }[] = [];
    let balance = principal;
    for (let year = 1; year <= termYears; year++) {
      let yearlyPrincipal = 0;
      let yearlyInterest = 0;
      for (let month = 0; month < 12; month++) {
        if (balance <= 0) break;
        const interestPayment = balance * r;
        const principalPayment = Math.min(monthly - interestPayment, balance);
        yearlyInterest += interestPayment;
        yearlyPrincipal += principalPayment;
        balance -= principalPayment;
      }
      if (balance < 0.01) balance = 0;
      yearly.push({ year, principalPaid: yearlyPrincipal, interestPaid: yearlyInterest, endingBalance: balance });
    }

    return { monthly, totalInterest, totalPaid, byTerm, yearly };
  }, [loanAmount, interestRate, termYears]);

  const handleDownload = () => {
    downloadCSV(
      `${slug}-balance-by-year.csv`,
      ["Year", "Principal Paid", "Interest Paid", "Ending Balance"],
      results.yearly.map((row) => [
        row.year,
        row.principalPaid.toFixed(2),
        row.interestPaid.toFixed(2),
        row.endingBalance.toFixed(2),
      ])
    );
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-text-primary focus:border-green focus:ring-1 focus:ring-green";

  return (
    <>
      <WebApplicationSchema
        name={title}
        url={`https://calcora.website/${slug}/`}
        description={description}
      />
      <FAQSchema faqs={faqs} />
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: breadcrumbLabel, url: `https://calcora.website/${slug}/` },
        ]}
      />
      <CalculatorShell
        title={title}
        description={description}
        formula={formula}
        example={example}
        faqs={faqs}
        relatedTools={relatedTools}
        breadcrumbs={[{ label: breadcrumbLabel }]}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <NumberInput
            id={`${slug}-amount`}
            min={0}
            step={1000}
            label="Loan Amount ($)"
            prefix="$"
            value={loanAmount}
            onChange={setLoanAmount}
            className={inputClass}
          />
          <NumberInput
            id={`${slug}-rate`}
            min={0}
            max={30}
            step={0.1}
            label="Interest Rate (%)"
            suffix="%"
            value={interestRate}
            onChange={setInterestRate}
            className={inputClass}
          />
          <div>
            <label htmlFor={`${slug}-term`} className="block text-sm font-medium text-text-primary mb-1">
              Loan Term (years)
            </label>
            <select
              id={`${slug}-term`}
              value={termYears}
              onChange={(e) => setTermYears(parseInt(e.target.value))}
              className={inputClass}
            >
              {TERMS.map((t) => (
                <option key={t} value={t}>
                  {t} years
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
                <tr key={row.years} className="border-b border-border last:border-0 hover:bg-surface/50">
                  <td className="px-4 py-2.5 text-text-primary">{row.years} years</td>
                  <td className="px-4 py-2.5 text-right text-text-primary">{money(row.monthly)}</td>
                  <td className="px-4 py-2.5 text-right text-text-secondary">{money(row.totalInterest)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AdSlot slotId={`${slug}-mid`} className="my-8" />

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
                    <th className="px-4 py-3 text-right font-medium text-text-primary">Principal Paid</th>
                    <th className="px-4 py-3 text-right font-medium text-text-primary">Interest Paid</th>
                    <th className="px-4 py-3 text-right font-medium text-text-primary">Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {results.yearly.map((row) => (
                    <tr key={row.year} className="border-b border-border last:border-0 hover:bg-surface/50">
                      <td className="px-4 py-2.5 text-text-primary">{row.year}</td>
                      <td className="px-4 py-2.5 text-right text-green">{money(row.principalPaid)}</td>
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

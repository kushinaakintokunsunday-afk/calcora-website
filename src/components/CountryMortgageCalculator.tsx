"use client";

import { useState, useMemo, type ReactNode } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { WebApplicationSchema, FAQSchema, BreadcrumbListSchema } from "@/components/Schema";
import { useMoney } from "@/lib/useCountry";
import { AdSlot } from "@/components/AdSlot";
import { NumberInput } from "@/components/NumberInput";

export interface CountryMortgageCalculatorProps {
  slug: string;
  title: string;
  description: string;
  formula: string;
  example: string;
  faqs: { question: string; answer: string }[];
  relatedTools: { href: string; label: string }[];
  breadcrumbLabel: string;
  defaultPrice: number;
  defaultDepositPct: number;
  defaultRate: number;
  defaultTermYears: number;
  termOptions: number[];
  priceLabel: string;
  depositLabel: string;
  rateLabel: string;
  extraSections?: ReactNode;
}

function monthlyPayment(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export function CountryMortgageCalculator({
  slug,
  title,
  description,
  formula,
  example,
  faqs,
  relatedTools,
  breadcrumbLabel,
  defaultPrice,
  defaultDepositPct,
  defaultRate,
  defaultTermYears,
  termOptions,
  priceLabel,
  depositLabel,
  rateLabel,
  extraSections,
}: CountryMortgageCalculatorProps) {
  const { money } = useMoney(slug);
  const [price, setPrice] = useState(defaultPrice);
  const [depositPct, setDepositPct] = useState(defaultDepositPct);
  const [rate, setRate] = useState(defaultRate);
  const [termYears, setTermYears] = useState(defaultTermYears);

  const results = useMemo(() => {
    const safePrice = Math.max(0, price);
    const safePct = Math.max(0, Math.min(100, depositPct));
    const deposit = (safePrice * safePct) / 100;
    const loan = Math.max(0, safePrice - deposit);
    const monthly = monthlyPayment(loan, Math.max(0, rate), termYears);
    return { deposit, loan, monthly, totalInterest: monthly * termYears * 12 - loan };
  }, [price, depositPct, rate, termYears]);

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
            id={`${slug}-price`}
            min={0}
            step={5000}
            label={priceLabel}
            value={price}
            onChange={setPrice}
            className={inputClass}
          />
          <NumberInput
            id={`${slug}-deposit`}
            min={0}
            max={100}
            step={1}
            label={depositLabel}
            suffix="%"
            value={depositPct}
            onChange={setDepositPct}
            className={inputClass}
          />
          <NumberInput
            id={`${slug}-rate`}
            min={0}
            max={30}
            step={0.05}
            label={rateLabel}
            suffix="%"
            value={rate}
            onChange={setRate}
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
              {termOptions.map((t) => (
                <option key={t} value={t}>
                  {t} years
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-lg bg-surface border border-border p-6 mb-6">
          <h2 className="text-sm font-medium text-text-muted uppercase tracking-wider mb-4">Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-text-secondary">Deposit</p>
              <p className="text-2xl font-bold text-navy">{money(results.deposit)}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary">Loan Amount</p>
              <p className="text-2xl font-bold text-navy">{money(results.loan)}</p>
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

        <AdSlot slotId={`${slug}-mid`} className="my-8" />

        {extraSections}
      </CalculatorShell>
    </>
  );
}

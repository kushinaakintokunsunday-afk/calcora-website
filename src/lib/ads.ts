export const ADSENSE_CLIENT = "ca-pub-7585642142236720";

export const AD_SLOTS: Record<string, string> = {
  "401k-mid": "8930284905",
  "amortization-mid": "8930284905",
  "apy-mid": "8930284905",
  "auto-loan-mid": "8930284905",
  "biweekly-mortgage-mid": "8930284905",
  "bmi-mid": "8930284905",
  "cagr-mid": "8930284905",
  "calorie-mid": "8930284905",
  "car-affordability-mid": "8930284905",
  "cd-mid": "8930284905",
  "compound-interest-mid": "8930284905",
  "compound-savings-mid": "8930284905",
  "credit-card-payoff-mid": "8930284905",
  "debt-mid": "8930284905",
  "dti-mid": "8930284905",
  "emi-mid": "8930284905",
  "emergency-fund-mid": "8930284905",
  "hourly-wage-mid": "8930284905",
  "inflation-mid": "8930284905",
  "loan-affordability-mid": "8930284905",
  "loan-comparison-mid": "8930284905",
  "mortgage-mid": "8930284905",
  "mortgage-refinance-mid": "8930284905",
  "net-worth-mid": "8930284905",
  "paycheck-mid": "8930284905",
  "percentage-mid": "8930284905",
  "personal-loan-mid": "8930284905",
  "retirement-mid": "8930284905",
  "roi-mid": "8930284905",
  "rule-of-72-mid": "8930284905",
  "sales-tax-mid": "8930284905",
  "savings-goal-mid": "8930284905",
  "simple-interest-mid": "8930284905",
  "student-loan-mid": "8930284905",
  "tax-bracket-mid": "8930284905",
  "vat-mid": "8930284905",
};

export function numericSlotFor(slotId: string): string | null {
  return AD_SLOTS[slotId] ?? null;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}
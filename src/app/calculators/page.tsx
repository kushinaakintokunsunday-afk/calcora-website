import type { Metadata } from "next";
import Link from "next/link";
import { CALCULATORS, CATEGORY_LABELS, type CalculatorCategory } from "@/lib/registry";
import { JsonLdScript } from "@/components/Schema";

export const metadata: Metadata = {
  title: "Free Financial Calculators: Mortgage, Tax & Loan",
  description:
    "Free financial calculators for mortgages, loans, taxes, savings and debt payoff. Compare options, see real numbers, no sign-up needed.",
  alternates: { canonical: "https://calcora.website/calculators/" },
  openGraph: {
    title: "Free Financial Calculators | Calcora",
    description:
      "Free online financial calculators for mortgages, loans, taxes, savings and debt payoff. No sign-up required.",
    url: "https://calcora.website/calculators/",
    type: "website",
  },
};

const CATEGORY_ORDER: CalculatorCategory[] = [
  "mortgage",
  "finance",
  "investment",
  "tax",
  "health",
  "utility",
];

export default function CalculatorsHubPage() {
  return (
    <>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": "https://calcora.website/calculators/#webpage",
              url: "https://calcora.website/calculators/",
              name: "Free Financial Calculators",
              description:
                "Free online financial calculators for mortgages, loans, taxes, savings, debt payoff and more.",
              isPartOf: { "@id": "https://calcora.website/#website" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://calcora.website" },
                { "@type": "ListItem", position: 2, name: "Calculators", item: "https://calcora.website/calculators/" },
              ],
            },
          ],
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <nav className="mb-8 text-sm text-text-secondary" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1">
            <li>
              <Link href="/" className="hover:text-text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-text-muted" aria-current="page">
              Calculators
            </li>
          </ol>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-3">Free Financial Calculators</h1>
        <p className="text-lg text-text-secondary mb-4 max-w-3xl">
          {CALCULATORS.length} free calculators for mortgages, loans, taxes, savings, investing and debt payoff.
          Every tool runs in your browser — no sign-up, no data leaves your device, and results update instantly as
          you type.
        </p>
        <p className="text-sm text-text-secondary mb-10 max-w-3xl">
          New to budgeting a home purchase? Start with the{" "}
          <Link href="/down-payment-calculator/" className="text-green hover:underline">
            down payment calculator
          </Link>{" "}
          and{" "}
          <Link href="/how-much-house-can-i-afford-100k-salary/" className="text-green hover:underline">
            affordability guide
          </Link>
          . Comparing rent versus buying? The{" "}
          <Link href="/rent-vs-buy-calculator/" className="text-green hover:underline">
            rent vs buy calculator
          </Link>{" "}
          lays out both costs honestly. Each calculator page shows its formula and a worked example so you can
          verify the math before trusting it with your own numbers.
        </p>

        {CATEGORY_ORDER.map((category) => {
          const items = CALCULATORS.filter((c) => c.category === category);
          if (items.length === 0) return null;
          return (
            <section key={category} className="mb-12">
              <h2 className="text-2xl font-semibold text-navy mb-5">{CATEGORY_LABELS[category]}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((calc) => (
                  <Link
                    key={calc.slug}
                    href={calc.path}
                    className="rounded-xl border border-border bg-white p-5 hover:border-green/50 hover:shadow-sm transition-all"
                  >
                    <h3 className="text-base font-semibold text-navy mb-1">{calc.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{calc.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <p className="text-sm text-text-muted mt-4">
          Results are estimates only and should not be considered financial advice. Always verify important figures
          with your lender or a qualified professional. See our{" "}
          <Link href="/methodology/" className="text-green hover:underline">
            methodology
          </Link>{" "}
          and{" "}
          <Link href="/editorial-policy/" className="text-green hover:underline">
            editorial policy
          </Link>{" "}
          for how calculations are built and reviewed.
        </p>
      </div>
    </>
  );
}

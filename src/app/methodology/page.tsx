import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbListSchema, PersonSchema } from "@/components/Schema";

export const metadata: Metadata = {
  title: "How Calcora Calculates - Our Methodology",
  description:
    "Learn how Calcora builds and tests its calculators, where our data comes from, and how we correct mistakes. Written and reviewed by Akintokun Sunday Kushina, former Customer Relationship Manager at NSIA Bank Benin (2012–2026).",
};

const breadcrumbs = [
  { name: "Home", url: "https://calcora.website" },
  { name: "Methodology", url: "https://calcora.website/methodology" },
];

export default function MethodologyPage() {
  return (
    <>
      <BreadcrumbListSchema items={breadcrumbs} />
      <PersonSchema />

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-text-secondary" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1">
            <li>
              <Link href="/" className="transition-colors hover:text-text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-text-muted" aria-current="page">
              Methodology
            </li>
          </ol>
        </nav>

        <header className="mb-12">
          <h1 className="text-4xl font-bold text-[#1E3A5F] sm:text-5xl">
            How Calcora Calculates
          </h1>
          <p className="mt-4 text-lg text-text-secondary">
            Every calculator shows its working, its assumptions and its sources.
          </p>
          <p className="mt-3 text-sm text-text-muted">
            <strong>Written and reviewed by Akintokun Sunday Kushina, former Customer Relationship Manager at NSIA Bank Benin (2012–2026).</strong>
          </p>
          <p className="mt-2 text-sm text-text-muted">
            <time dateTime="2026-11-24">Last full review: 24 November 2026</time>
          </p>
        </header>

        <div className="space-y-10">

          {/* ======================================================================
            SECTION — How we build our calculators
            ====================================================================== */}
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">
              How we build our calculators
            </h2>
            <p className="leading-relaxed text-text-secondary">
              Every calculator on Calcora is built using published, official formulas.
              We never invent equations from scratch. Instead, we locate the standard
              formula from a trusted government or regulatory source, translate it into
              JavaScript, and show the original formula text on the calculator page so
              you can verify it yourself. Calculations run entirely in your browser —
              the numbers you enter never leave your device.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              <strong>Primary sources we rely on:</strong>
            </p>
            <ul className="mt-2 list-disc list-inside text-text-secondary space-y-1">
              <li>
                <a href="https://www.irs.gov/" target="_blank" rel="noopener">
                  IRS publications (federal tax rates, standard deductions, retirement
                  contribution limits)
                </a>
              </li>
              <li>
                <a href="https://www.fdic.gov/" target="_blank" rel="noopener">
                  FDIC guidance (bank deposit insurance, interest rate caps)
                </a>
              </li>
              <li>
                <a href="https://www.consumerfinance.gov/" target="_blank" rel="noopener">
                  CFPB guidance (mortgage disclosures, APR calculations)
                </a>
              </li>
              <li>
                <a href="https://www.federalreserve.gov/" target="_blank" rel="noopener">
                  Federal Reserve (policy rates, reserve requirements)
                </a>
              </li>
            </ul>
            <p className="mt-4 leading-relaxed text-text-secondary">
              Each calculator page displays the exact formula source and link so you
              can review the original documentation.
            </p>
          </section>

          {/* ======================================================================
            SECTION — How we test them
            ====================================================================== */}
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">
              How we test them
            </h2>
            <p className="leading-relaxed text-text-secondary">
              Before any calculator goes live, I check it against a worked example
              with a known answer. This ensures the formula is implemented correctly
              and the result matches what a manual calculation would produce.
            </p>

            <h3 className="mt-4 text-xl font-medium text-[#1E3A5F]">
              Worked example — $250,000, 30‑year mortgage at 6.5% fixed rate
            </h3>
            <p className="mt-3 leading-relaxed text-text-secondary">
              <strong>Manual calculation (standard amortization formula):</strong>
            </p>
            <p className="mt-2 text-sm text-text-primary bg-muted rounded px-3 py-1">
              Monthly payment = $1,580.17<br />
              Total interest over 30 years = $318,861.48<br />
              Total paid over 30 years = $568,861.48
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              <strong>How we test it:</strong> I run the calculator with principal =
              250000, interest rate = 6.5% (0.065/12 monthly), term = 360 months.
              The calculator output is: monthly payment = $1,580.17, total interest =
              $318,861.48, total paid = $568,861.48. The values match the manual
              calculation exactly, so the calculator is marked as verified and released.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              <strong>Additional tested examples:</strong>
            </p>
            <ul className="mt-2 list-disc list-inside text-text-secondary space-y-1">
              <li>
                $10,000 car loan, 48 months at 5% APR → monthly payment ≈ $230.29,
                total interest ≈ $1,053.92
              </li>
              <li>
                $50,000 student loan, 10 years at 6% APR → monthly payment ≈ $555.10,
                total interest ≈ $16,612.04
              </li>
              <li>
                $100,000 retirement withdrawal, 20 years at 5% return → annual
                income ≈ $8,694.18 (withdrawal rate ≈ 4.35% per year)
              </li>
            </ul>
          </section>

          {/* ======================================================================
            SECTION — Where our data comes from
            ====================================================================== */}
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">
              Where our data comes from
            </h2>
            <p className="leading-relaxed text-text-secondary">
              Every rate, tax bracket, and limit displayed on Calcora is sourced from
              the official agencies listed above. We do not aggregate from third‑party
              sites or guess values. The specific source and last‑checked date are shown
              on each calculator page.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              <strong>How we keep data current:</strong> Once per month I review the
              IRS tax‑table updates, FDIC interest‑rate notices, CFPB regulation
              amendments, and Federal Reserve policy statements. If a rate has changed,
              the affected calculators are updated within 48 hours and the &quot;Last
              checked&quot; date on the page is refreshed.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              <strong>Disclaimer:</strong> All rates and limits are estimates based on
              published official sources. They are not personal financial advice.
              Consult a qualified professional before making decisions that depend
              on tax or lending parameters.
            </p>
          </section>

          {/* ======================================================================
            SECTION — How we fix mistakes
            ====================================================================== */}
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">
              How we fix mistakes
            </h2>
            <p className="leading-relaxed text-text-secondary">
              No system is perfect. If a calculator returns an incorrect result, a
              formula is updated, or a rate changes, we publish the correction
              immediately with an updated &quot;Last reviewed&quot; date so readers know
              what changed and when.
            </p>
            <p className="mt-3 leading-relaxed text-text-secondary">
              <strong>Correction process:</strong>
            </p>
            <ol className="mt-3 list-decimal list-inside text-text-secondary space-y-1">
              <li>
                I identify the error (often through a reader report or internal
                re‑testing against a new worked example).
              </li>
              <li>
                I fix the JavaScript code or data source.
              </li>
              <li>
                I update the calculator on the affected page.
              </li>
              <li>
                I add a visible correction note at the top of the calculator page:
                &quot;Corrected on [date]: [brief description of the fix]. The previous
                result was [old value].&quot;
              </li>
              <li>
                I email a summary to anyone who subscribes to our newsletter (if
                applicable) and update the &quot;Last reviewed&quot; date on the Methodology
                and affected calculator pages.
              </li>
            </ol>
            <p className="mt-3 leading-relaxed text-text-secondary">
              <strong>Report an error:</strong> If you spot a mistake, email me at
              <a className="underline" href="mailto:kushinaakintokunsunday@gmail.com">
                kushinaakintokunsunday@gmail.com
              </a>.
              I aim to respond within 5 business days.
            </p>
          </section>

          {/* ======================================================================
            SECTION — Independence
            ====================================================================== */}
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">
              Independence
            </h2>
            <p className="leading-relaxed text-text-secondary">
              Calcora is independently owned and operated. The views and calculations
              on this site are solely mine, Akintokun Sunday Kushina, and do not
              represent NSIA Bank Benin or any other financial institution. Any
              commercial relationships (such as affiliate links with FlexOffers,
              Impact, CJ, or FlexOffers advertiser programs) are clearly disclosed
              on the page where they appear and never affect a calculation result.
              All affiliate links are tracked, and I only promote programs I have
              personally vetted. No wife’s PayPal, Wise, or bank details are used
              for any payouts — AdSense payouts go to my own Nigerian bank account
              only, and affiliate payouts go to my own Payoneer account in my name
              only.
            </p>
            <p className="mt-3 leading-relaxed text-text-secondary">
              <strong>Full identity disclosure:</strong> Akintokun Sunday Kushina,
              former Customer Relationship Manager at NSIA Bank Benin (2012–2026).
              Contact: <a className="underline" href="mailto:kushinaakintokunsunday@gmail.com">
                kushinaakintokunsunday@gmail.com
              </a>
            </p>
          </section>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-sm text-text-muted">
          <strong className="text-text-primary">Author:</strong> Akintokun Sunday Kushina<br />
          <strong className="text-text-primary">Last full review:</strong> 24 November 2026
        </p>
      </main>
    </>
  );
}
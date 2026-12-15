import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbListSchema } from "@/components/Schema";

export const metadata: Metadata = {
  title: "Editorial Policy - How Calcora Calculators Are Built and Reviewed",
  description:
    "How Calcora calculators are written, calculated, tested and reviewed: our standards for formulas, worked examples, accuracy and advertising disclosure.",
  alternates: { canonical: "https://calcora.website/editorial-policy/" },
  openGraph: {
    title: "Editorial Policy | Calcora",
    description:
      "How Calcora calculators are built, tested and reviewed, including our advertising and affiliate disclosure standards.",
    url: "https://calcora.website/editorial-policy/",
    type: "website",
  },
};

export default function EditorialPolicyPage() {
  return (
    <>
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://calcora.website" },
          { name: "Editorial Policy", url: "https://calcora.website/editorial-policy/" },
        ]}
      />
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-text-secondary" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1">
            <li>
              <Link href="/" className="hover:text-text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-text-muted" aria-current="page">
              Editorial Policy
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <h1 className="text-4xl font-bold text-navy sm:text-5xl">Editorial Policy</h1>
          <p className="mt-4 text-lg text-text-secondary">
            How Calcora calculators are written, calculated, tested and reviewed — so you can trust the numbers
            before you act on them.
          </p>
        </header>

        <div className="space-y-10 text-text-secondary leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-navy mb-3">Who writes and reviews Calcora</h2>
            <p>
              Calcora is an independent project written and maintained by{" "}
              <strong className="text-text-primary">Akintokun Sunday Kushina</strong>, founder of the site and a
              former Customer Relationship Manager at NSIA Bank Benin (2012–2026). Content is written and reviewed
              by the founder — we are a small, one-person operation, and we do not present the author as a licensed
              financial adviser, accountant or attorney. What we offer instead is transparent, checkable
              calculation: every formula is published on its calculator page, and every worked example can be
              reproduced by hand from the inputs shown.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-navy mb-3">How calculations are built</h2>
            <p>
              Each calculator implements a standard, widely published formula — the amortization formula for loans
              and mortgages, future-value annuities for savings and retirement accounts, statutory reduction and
              delayed-credit percentages for Social Security claiming, and similar textbook methods elsewhere. The
              formula used appears on the page itself, along with a worked example using the calculator&apos;s
              default inputs. Our{" "}
              <Link href="/methodology/" className="hover:text-navy hover:underline">
                methodology page
              </Link>{" "}
              documents the conventions behind the main tools in more detail, including compounding assumptions and
              rounding approach.
            </p>
            <p className="mt-3">
              Calculations run entirely in your browser in JavaScript. Your inputs are never sent to a server, stored
              or shared — the same privacy-first design described on our{" "}
              <Link href="/about/" className="hover:text-navy hover:underline">
                about page
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-navy mb-3">Testing and accuracy</h2>
            <p>
              Before a calculator is published, its outputs are checked against independent hand calculations and
              worked examples for the default inputs. Results are estimates, not quotes: real lending decisions
              depend on your full credit profile, the property, taxes, insurance and program rules that no generic
              calculator can know. Assumptions that materially affect a result — for example the 1.45% annual
              tax-and-insurance estimate in the affordability guide, or the exclusion of cost-of-living adjustments
              in the Social Security calculator — are stated on the page, next to the numbers they affect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-navy mb-3">Review and updates</h2>
            <p>
              Rules and figures change — tax brackets, HSA contribution limits, Social Security bend points and
              lending programs among them. We review pages when those frameworks change and keep the{" "}
              <Link href="/about/" className="hover:text-navy hover:underline">
                about page
              </Link>{" "}
              dated with our last review. If you spot an error, please tell us through the{" "}
              <Link href="/contact/" className="hover:text-navy hover:underline">
                contact page
              </Link>
              ; verified corrections are applied and the affected pages updated. We do not accept payment to alter
              formulas, rankings, default inputs in our favor, or the conclusions a calculator reaches.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-navy mb-3">Advertising and affiliate disclosure</h2>
            <p>
              Calcora is free to use and supported by advertising, including Google AdSense. From time to time we
              may also include links to products or services (for example lenders or tax software). Partnerships
              never change a calculator&apos;s math, its results or the order in which tools are presented, and
              partners do not review or approve our content before publication.
            </p>
            <p className="mt-3">
              Any affiliate link carries <code className="text-text-primary">rel=&quot;sponsored nofollow&quot;</code>{" "}
              and is labeled with a disclosure on the page. If you click such a link and sign up or purchase, we may
              earn a commission at no additional cost to you. Ads are clearly set apart from calculator results;
              nothing about an ad placement influences the numbers a tool returns.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-navy mb-3">What we are not</h2>
            <p>
              Calcora provides educational calculators and general information. Nothing on this site is financial,
              tax, legal or medical advice, and nothing substitutes for advice from a qualified professional who
              knows your situation. See our{" "}
              <Link href="/disclaimer/" className="hover:text-navy hover:underline">
                disclaimer
              </Link>{" "}
              and{" "}
              <Link href="/terms/" className="hover:text-navy hover:underline">
                terms of service
              </Link>{" "}
              for the full statement of responsibilities.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

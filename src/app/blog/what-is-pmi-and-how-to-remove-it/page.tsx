import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema, BreadcrumbListSchema } from "@/components/Schema";

export const metadata: Metadata = {
  title: "What Is PMI and How to Remove It (With the Math)",
  description:
    "Private mortgage insurance costs $100+ a month on low-down-payment loans. Learn what PMI is, what it costs, and the fastest legitimate ways to drop it.",
};

const breadcrumbs = [
  { name: "Home", url: "https://calcora.website" },
  { name: "Blog", url: "https://calcora.website/blog" },
  {
    name: "What Is PMI and How to Remove It",
    url: "https://calcora.website/blog/what-is-pmi-and-how-to-remove-it",
  },
];

const faqs = [
  {
    question: "What is PMI?",
    answer:
      "Private mortgage insurance (PMI) protects the lender — not you — if you default on a conventional loan with less than 20% down. You pay the premium, typically 0.3% to 1% of the loan per year, collected monthly with your mortgage payment.",
  },
  {
    question: "How much does PMI cost?",
    answer:
      "On a $315,000 loan (10% down on a $350,000 home) at 0.5% per year, PMI is about $131 a month or $1,575 a year. Over four years without removal that is roughly $6,300 paid for insurance that does not protect you. Your exact rate depends on credit score, loan-to-value and loan type.",
  },
  {
    question: "When can I cancel PMI?",
    answer:
      "On conventional loans you can generally request cancellation once your balance reaches 80% of the original home value (a 20% stake), subject to payment history and a new appraisal in some cases. Servicers must automatically terminate PMI at 78% loan-to-value based on the original amortization schedule. FHA mortgage insurance follows different rules and often lasts much longer.",
  },
  {
    question: "Is PMI tax-deductible?",
    answer:
      "The deduction for PMI premiums has expired and been extended multiple times with changing rules. Do not assume deductibility — check current-year IRS guidance or ask a tax professional before counting on it.",
  },
];

export default function WhatIsPmiPost() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbListSchema items={breadcrumbs} />

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-text-secondary" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1">
            <li>
              <Link href="/" className="hover:text-text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog/" className="hover:text-text-primary transition-colors">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-text-muted" aria-current="page">
              What Is PMI and How to Remove It
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="text-4xl font-bold text-[#1E3A5F] sm:text-5xl">
              What Is PMI and How to Remove It (With the Math)
            </h1>
            <div className="mt-4 flex items-center gap-3 text-sm text-text-muted">
              <time dateTime="2026-12-15">December 15, 2026</time>
              <span aria-hidden="true">&middot;</span>
              <span>6 min read</span>
            </div>
          </header>

          <div className="space-y-8 text-text-primary leading-relaxed">
            <p className="text-lg">
              PMI is the monthly surcharge most low-down-payment buyers pay without fully understanding. It exists
              to protect your lender — and unlike most loan costs, you can often eliminate it years before the loan
              ends. Here is what it is, what it really costs, and how to drop it.
            </p>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">PMI in one paragraph</h2>
              <p>
                When you put less than 20% down on a conventional mortgage, your lender requires{" "}
                <strong>private mortgage insurance</strong>. You pay the premium; the insurer pays the lender if you
                default. Premiums typically run <strong>0.3% to 1% of the loan balance per year</strong> depending on
                your credit score, loan-to-value ratio and loan type — collected monthly alongside principal,
                interest, taxes and insurance. It is <em>not</em> homeowners insurance and it does not protect you.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">What PMI actually costs you</h2>
              <p>
                On a <strong>$315,000 loan</strong> (10% down on a $350,000 home) at a mid-range 0.5% annual premium,
                PMI costs about <strong>$131 a month</strong>. If it stays for four years that is roughly{" "}
                <strong>$6,300</strong> — paid for coverage that solely benefits the lender. Weaker credit or a
                smaller down payment pushes the rate toward 1%, doubling that figure. Run your own numbers in our{" "}
                <Link href="/down-payment-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Down Payment Calculator
                </Link>
                , which estimates PMI automatically at under 20% down.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">Three legitimate ways to remove it</h2>
              <ul className="list-disc space-y-2 pl-6 text-text-secondary">
                <li>
                  <strong>Reach 80% loan-to-value.</strong> On conventional loans you can generally request
                  cancellation once your balance falls to 80% of the <em>original</em> value, provided you are
                  current on payments. Servicers must terminate automatically at 78% on the original amortization
                  schedule.
                </li>
                <li>
                  <strong>Appreciate your way there.</strong> If the home has gained value, a new appraisal
                  showing 80% LTV against current value can qualify you earlier (lenders may require seasoning and
                  a clean payment history).
                </li>
                <li>
                  <strong>Pay principal down faster.</strong> A lump-sum or accelerated payments pull the 80%
                  date forward — months sooner can mean hundreds saved. Our{" "}
                  <Link href="/mortgage-payoff-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                    Mortgage Payoff Calculator
                  </Link>{" "}
                  shows how extra payments move your payoff (and PMI-removal) dates.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">FHA loans play by different rules</h2>
              <p>
                FHA mortgage insurance (MIP) is not the same product. With less than 10% down, FHA MIP generally
                stays for the life of the loan; with 10% or more down it drops after 11 years. That longevity is a
                major reason buyers compare FHA against conventional-plus-PMI on total cost, not just the monthly
                premium. If dropping insurance matters to you, ask each lender to quote both structures over a
                five-year horizon.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">Frequently Asked Questions</h2>
              <div className="space-y-6">
                {faqs.map((faq, i) => (
                  <div key={i}>
                    <h3 className="font-semibold text-[#1E3A5F]">{faq.question}</h3>
                    <p className="mt-1 text-text-secondary">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="mt-12 rounded-xl border border-border bg-card p-6">
            <h2 className="mb-3 text-xl font-semibold text-[#1E3A5F]">Related Calculators</h2>
            <ul className="space-y-2 text-text-secondary">
              <li>
                <Link href="/down-payment-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Down Payment Calculator
                </Link>{" "}
                — See PMI estimates at every down payment level.
              </li>
              <li>
                <Link href="/mortgage-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Mortgage Calculator
                </Link>{" "}
                — Monthly payment with PMI, taxes and insurance.
              </li>
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}

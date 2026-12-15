import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema, BreadcrumbListSchema } from "@/components/Schema";

export const metadata: Metadata = {
  title: "How Much Down Payment Do I Need? 3%, 10% or 20% Explained",
  description:
    "Minimum down payments by loan type, what 3%, 5%, 10% and 20% cost on a real home, plus PMI and the closing costs buyers forget.",
};

const breadcrumbs = [
  { name: "Home", url: "https://calcora.website" },
  { name: "Blog", url: "https://calcora.website/blog" },
  {
    name: "How Much Down Payment Do I Need?",
    url: "https://calcora.website/blog/how-much-down-payment-do-i-need",
  },
];

const faqs = [
  {
    question: "What is the minimum down payment for a home?",
    answer:
      "Conventional loans allow 3% down, FHA loans 3.5%, and VA loans 0% for eligible borrowers. The minimum is not the optimum: below 20% down you pay private mortgage insurance (PMI) on conventional loans, and the larger loan raises your monthly payment and lifetime interest.",
  },
  {
    question: "How much is 20% down on a $350,000 home?",
    answer:
      "20% of $350,000 is $70,000, leaving a $280,000 loan. At 6.5% over 30 years that loan costs about $1,770 a month in principal and interest, with no PMI. Compare that with 3% down: $10,500 upfront, a $339,500 loan, about $2,146 a month plus roughly $141 of PMI.",
  },
  {
    question: "What other cash do I need at closing?",
    answer:
      "Closing costs typically run 2% to 5% of the purchase price — lender fees, title insurance, appraisal, prepaid taxes and insurance, and recording charges. On a $350,000 home budget $7,000 to $17,500 on top of the down payment, plus moving costs and a post-closing emergency fund.",
  },
  {
    question: "Is it worth stretching to 20% down?",
    answer:
      "Often yes, because 20% eliminates PMI (worth roughly $110–$145 a month on these examples) and may unlock better rate pricing at the 80% loan-to-value band. It is not worth it if reaching 20% empties your emergency fund — keep 3–6 months of expenses liquid after closing.",
  },
];

export default function DownPaymentGuidePost() {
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
              How Much Down Payment Do I Need?
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="text-4xl font-bold text-[#1E3A5F] sm:text-5xl">
              How Much Down Payment Do I Need? 3%, 10% or 20% Explained
            </h1>
            <div className="mt-4 flex items-center gap-3 text-sm text-text-muted">
              <time dateTime="2026-12-15">December 15, 2026</time>
              <span aria-hidden="true">&middot;</span>
              <span>6 min read</span>
            </div>
          </header>

          <div className="space-y-8 text-text-primary leading-relaxed">
            <p className="text-lg">
              The honest answer to &ldquo;how much down payment do I need?&rdquo; is: anywhere from 0% to 20% — and
              the right number depends less on the minimum you are allowed than on what each level costs you every
              month afterward.
            </p>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">The minimums by loan type</h2>
              <ul className="list-disc space-y-2 pl-6 text-text-secondary">
                <li>
                  <strong>Conventional:</strong> as low as 3% down for qualifying borrowers.
                </li>
                <li>
                  <strong>FHA:</strong> 3.5% down, with mandatory mortgage insurance premiums.
                </li>
                <li>
                  <strong>VA loans:</strong> 0% down for eligible veterans and service members, usually with a
                  funding fee.
                </li>
                <li>
                  <strong>USDA:</strong> 0% down in eligible rural areas for income-qualifying buyers.
                </li>
              </ul>
              <p className="mt-3">
                Every one of those low-down-payment paths pairs the small deposit with mortgage insurance of some
                kind. That insurance is the real price of a small down payment.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">Each level, priced on a $350,000 home</h2>
              <p>At 6.5% over 30 years, the four common levels look like this:</p>
              <ul className="mt-3 list-disc space-y-1 pl-6 text-text-secondary">
                <li>
                  <strong>3% down ($10,500):</strong> $339,500 loan — about $2,146/month plus roughly $141/month
                  of PMI.
                </li>
                <li>
                  <strong>5% down ($17,500):</strong> $332,500 loan — about $2,102/month plus roughly $139/month
                  of PMI.
                </li>
                <li>
                  <strong>10% down ($35,000):</strong> $315,000 loan — about $1,991/month plus roughly $131/month
                  of PMI.
                </li>
                <li>
                  <strong>20% down ($70,000):</strong> $280,000 loan — about $1,770/month, no PMI.
                </li>
              </ul>
              <p className="mt-3">
                Notice the pattern: the first few percent of extra down payment mainly buys down the insurance
                cost and loan size. The jump from 10% to 20% is the valuable one because PMI disappears entirely.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">The cash nobody budgets for</h2>
              <p>
                The down payment is only part of cash to close. Expect <strong>closing costs of 2%–5% of the
                price</strong> on top — lender fees, title insurance, escrow prepaids for taxes and insurance,
                appraisal and recording. On a $350,000 home that is roughly <strong>$7,000–$17,500</strong>,
                before movers. And keep an emergency fund <em>after</em> closing: stretching to 20% by emptying
                savings trades a monthly PMI bill for genuine fragility.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">A practical way to choose</h2>
              <ul className="list-disc space-y-2 pl-6 text-text-secondary">
                <li>
                  <strong>Start at 20%</strong> if it does not breach your emergency fund — then stop there.
                </li>
                <li>
                  <strong>10% is the reasonable middle</strong> if 20% delays buying by years: PMI drops off as
                  you approach 20% equity, often within 2–4 years.
                </li>
                <li>
                  <strong>3%–5% makes sense</strong> when you are buying below your means in a strong market and
                  the alternative is years more of rent — just model the PMI years honestly.
                </li>
              </ul>
              <p className="mt-3">
                Run your own price and percentage through our{" "}
                <Link href="/down-payment-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Down Payment Calculator
                </Link>{" "}
                to see the cash and monthly payment at each level.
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
                — Down payment, loan and cash to close for any home.
              </li>
              <li>
                <Link href="/down-payment-on-300k-house/" className="font-medium text-[#1E3A5F] hover:underline">
                  Down Payment on a $300,000 House
                </Link>{" "}
                — Cash needed at every level on a $300k home.
              </li>
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}

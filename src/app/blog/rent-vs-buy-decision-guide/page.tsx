import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema, BreadcrumbListSchema } from "@/components/Schema";

export const metadata: Metadata = {
  title: "Renting vs Buying a Home: A Decision Guide With Real Numbers",
  description:
    "Rent or buy? Compare unrecoverable costs — interest, taxes, upkeep, appreciation and opportunity cost — over your time horizon, with a worked example.",
};

const breadcrumbs = [
  { name: "Home", url: "https://calcora.website" },
  { name: "Blog", url: "https://calcora.website/blog" },
  {
    name: "Renting vs Buying a Home",
    url: "https://calcora.website/blog/rent-vs-buy-decision-guide",
  },
];

const faqs = [
  {
    question: "Is it cheaper to rent or buy?",
    answer:
      "It depends mainly on three things: how long you will stay, home-price appreciation, and what your down payment would earn if invested instead. At our worked-example defaults ($400,000 home, 20% down, $2,000 rent, 7-year horizon), buying's unrecoverable cost is about $172,300 versus about $183,900 in rent. Change appreciation to 0% and renting wins by roughly $80,400.",
  },
  {
    question: "Why do calculators ignore principal payments?",
    answer:
      "Principal payments are not a cost — they are forced savings that come back as equity when you sell. The true economic cost of owning is interest, taxes, insurance, maintenance, closing costs and the investment growth your down payment gives up, minus appreciation. Comparing those unrecoverable costs against total rent is the cleanest method.",
  },
  {
    question: "How long should I plan to stay before buying makes sense?",
    answer:
      "Most calculations flip in buying's favor somewhere between five and ten years. Closing costs (about 2% of price) and resale costs need time to recoup, and early mortgage years are interest-heavy. If you might move within three years, renting usually wins unless appreciation is exceptional.",
  },
  {
    question: "What does the comparison leave out?",
    answer:
      "Monthly cash-flow differences, moving costs, tax effects like the mortgage interest deduction, homeowners association fees, and the value of stability and customization. Run the numbers, then weigh the lifestyle factors the math cannot price.",
  },
];

export default function RentVsBuyGuidePost() {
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
              Renting vs Buying a Home
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="text-4xl font-bold text-[#1E3A5F] sm:text-5xl">
              Renting vs Buying a Home: A Decision Guide With Real Numbers
            </h1>
            <div className="mt-4 flex items-center gap-3 text-sm text-text-muted">
              <time dateTime="2026-12-15">December 15, 2026</time>
              <span aria-hidden="true">&middot;</span>
              <span>6 min read</span>
            </div>
          </header>

          <div className="space-y-8 text-text-primary leading-relaxed">
            <p className="text-lg">
              &ldquo;Renting is throwing money away&rdquo; is the most durable myth in personal finance. So is its
              opposite. The honest answer depends on your time horizon, local prices, and what your down payment
              would earn if you kept it invested. Here is how to run the comparison properly — and where the
              answer flips.
            </p>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">Think in unrecoverable costs</h2>
              <p>
                When you write a mortgage check, part of it (principal) comes back to you as equity when you sell.
                That part is saving, not cost. The money that never returns is: <strong>interest</strong>,{" "}
                <strong>property tax</strong>, <strong>insurance</strong>, <strong>maintenance</strong>,{" "}
                <strong>closing costs</strong>, and the <strong>investment growth your down payment gives up</strong>{" "}
                by sitting in a house instead of a portfolio. Home-price <strong>appreciation</strong> works in the
                other direction — it is money you keep.
              </p>
              <p className="mt-3">
                Renting is simpler: every rent dollar is unrecoverable. So the correct question is not &ldquo;which
                monthly payment is lower?&rdquo; but &ldquo;which pile of unrecoverable costs is smaller over the
                years I will actually live there?&rdquo;
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">A worked example</h2>
              <p>
                Take a <strong>$400,000 home</strong> with 20% down ($80,000), a 6.5% mortgage, and a comparable
                rental at <strong>$2,000 a month</strong> rising 3% a year. Assume the home appreciates 3% a year,
                investments return 7%, and you stay <strong>seven years</strong>:
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-6 text-text-secondary">
                <li>
                  <strong>Interest paid over 7 years:</strong> about $139,200
                </li>
                <li>
                  <strong>Tax, insurance and maintenance (2.45% of price per year):</strong> about $68,600
                </li>
                <li>
                  <strong>Closing costs (2%):</strong> about $8,000
                </li>
                <li>
                  <strong>Down payment opportunity cost:</strong> about $48,500 of forgone growth at 7%
                </li>
                <li>
                  <strong>Minus appreciation kept:</strong> about $91,950
                </li>
                <li>
                  <strong>Net cost of buying:</strong> about $172,300
                </li>
                <li>
                  <strong>Total rent over the same 7 years:</strong> about $183,900
                </li>
              </ul>
              <p className="mt-3">
                Buying wins — but only by about <strong>$11,600 over seven years</strong>. That is much closer than
                either camp&apos;s slogans suggest.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">When the answer flips</h2>
              <ul className="list-disc space-y-2 pl-6 text-text-secondary">
                <li>
                  <strong>Zero appreciation:</strong> remove the $91,950 appreciation credit and buying costs about
                  $264,300 — renting wins by roughly $80,400.
                </li>
                <li>
                  <strong>Short stay:</strong> at three years, closing costs and opportunity cost dominate while
                  appreciation has barely accumulated. Renting usually wins.
                </li>
                <li>
                  <strong>High investment returns:</strong> every extra point of portfolio return raises the
                  opportunity cost of the down payment and tilts the answer toward renting.
                </li>
                <li>
                  <strong>Expensive renting relative to prices:</strong> when annual rent approaches 5% of the home
                  price, buying&apos;s interest-plus-carrying costs struggle to beat it.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">What the math cannot decide for you</h2>
              <p>
                Stability, control over your living space, school districts, commute, and the simple value of
                putting down roots do not appear in any spreadsheet — and they are legitimate reasons to buy even
                when renting is cheaper on paper, or to keep renting when buying wins narrowly. Use the calculation
                to exclude clearly bad deals, then decide the close calls on quality of life. Run your own inputs
                in our{" "}
                <Link href="/rent-vs-buy-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Rent vs Buy Calculator
                </Link>{" "}
                before you commit to either signing a lease renewal or an offer.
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
                <Link href="/rent-vs-buy-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Rent vs Buy Calculator
                </Link>{" "}
                — Compare unrecoverable costs over your horizon.
              </li>
              <li>
                <Link href="/down-payment-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Down Payment Calculator
                </Link>{" "}
                — Cash needed and monthly payment at any deposit level.
              </li>
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}

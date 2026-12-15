import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema, BreadcrumbListSchema } from "@/components/Schema";

export const metadata: Metadata = {
  title: "HELOC vs Home Equity Loan: Which Costs Less?",
  description:
    "A HELOC charges interest only on what you draw; a home equity loan is a fixed lump sum. Compare total costs with real numbers before you borrow.",
};

const breadcrumbs = [
  { name: "Home", url: "https://calcora.website" },
  { name: "Blog", url: "https://calcora.website/blog" },
  {
    name: "HELOC vs Home Equity Loan",
    url: "https://calcora.website/blog/heloc-vs-home-equity-loan",
  },
];

const faqs = [
  {
    question: "Is a HELOC cheaper than a home equity loan?",
    answer:
      "Only if you draw part of the line or repay quickly. A HELOC charges interest solely on the drawn balance, which is ideal for phased projects. If you draw the full amount and hold it, a fixed-rate home equity loan usually costs less because its rate is lower and its payment is fixed from month one.",
  },
  {
    question: "What happens when a HELOC draw period ends?",
    answer:
      "Drawing stops and the balance enters a repayment phase (often 20 years) where you pay principal and interest. The payment rises accordingly — $20,000 at 8.5% costs about $142 a month interest-only, then about $174 a month amortized over 20 years. Budget for the second number from the start.",
  },
  {
    question: "Can HELOC rates change?",
    answer:
      "Yes. Most HELOCs are variable, typically prime plus a margin, so payments move when the Federal Reserve moves policy rates. A 1% rise adds about $17 a month per $20,000 drawn. Some lenders offer fixed-rate locks on a portion of the balance for a fee; compare that against a fixed home equity loan.",
  },
  {
    question: "Which is better for a kitchen remodel?",
    answer:
      "If the project draws funds in stages over months, the HELOC avoids interest on money you have not spent yet. If you know the total cost upfront and want payment certainty, the fixed equity loan is simpler and often cheaper. Either way, keep a payment buffer for the HELOC's repayment phase.",
  },
];

export default function HelocVsEquityLoanPost() {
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
              HELOC vs Home Equity Loan
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="text-4xl font-bold text-[#1E3A5F] sm:text-5xl">
              HELOC vs Home Equity Loan: Which Costs Less?
            </h1>
            <div className="mt-4 flex items-center gap-3 text-sm text-text-muted">
              <time dateTime="2026-12-15">December 15, 2026</time>
              <span aria-hidden="true">&middot;</span>
              <span>6 min read</span>
            </div>
          </header>

          <div className="space-y-8 text-text-primary leading-relaxed">
            <p className="text-lg">
              Both products borrow against your home&apos;s equity, but they charge interest in opposite ways. Choose
              wrong and the same $30,000 project can cost thousands more — the difference is how each loan treats
              money you have not spent yet.
            </p>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">How each one charges you</h2>
              <p>
                A <strong>home equity loan</strong> is a lump sum with a fixed rate and fixed payment, like a second
                mortgage. You pay interest on the whole amount from day one, whether you have spent it or not.
              </p>
              <p className="mt-3">
                A <strong>HELOC</strong> (home equity line of credit) is a revolving line. During the draw period —
                often 10 years — you typically pay <strong>interest only on what you have drawn</strong>. Undrawn
                credit costs nothing. After the draw period, the line closes to new borrowing and the balance
                amortizes over a repayment term, commonly 20 years.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">The same $30,000, two ways</h2>
              <ul className="mt-3 list-disc space-y-1 pl-6 text-text-secondary">
                <li>
                  <strong>Home equity loan at 8% for 10 years:</strong> about $364/month, roughly $13,700 of total
                  interest, payment never changes.
                </li>
                <li>
                  <strong>HELOC fully drawn at 8.5%:</strong> about $213/month interest-only — but sustained for
                  the full 10-year draw that is roughly $25,500 of interest, and you still owe the entire $30,000
                  principal afterward.
                </li>
                <li>
                  <strong>HELOC drawn in stages</strong> (say $10,000 average balance over the project): interest
                  at 8.5% is only about $71/month while you build — the cheapest path by far.
                </li>
              </ul>
              <p className="mt-3">
                The lesson: a HELOC wins when spending is phased or partial. Fully drawn and held, the fixed-rate
                loan almost always wins because its rate is lower and amortization starts immediately.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">Rate risk cuts both ways</h2>
              <p>
                Most HELOCs float with the prime rate plus your margin. A 1% prime increase adds about $17 a month
                per $20,000 drawn — modest on small balances, real on large ones. Fixed equity loans remove that
                risk entirely. Some HELOCs offer fixed-rate locks on a portion of the balance; check the lock fee
                and minimums before assuming you can have flexibility and certainty at once.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">How to decide</h2>
              <ul className="list-disc space-y-2 pl-6 text-text-secondary">
                <li>
                  <strong>Known amount, known timeline?</strong> Take the fixed home equity loan for payment
                  certainty and lower total interest.
                </li>
                <li>
                  <strong>Phased project or uncertain scope?</strong> The HELOC&apos;s pay-as-you-draw structure
                  avoids interest on unspent funds.
                </li>
                <li>
                  <strong>Either way,</strong> budget using the HELOC&apos;s repayment-phase payment, not the
                  interest-only teaser, and keep the drawn balance as low as the project allows.
                </li>
              </ul>
              <p className="mt-3">
                Model your own draw with our{" "}
                <Link href="/heloc-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  HELOC Calculator
                </Link>{" "}
                — it shows both the draw-period and repayment-phase payments side by side.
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
                <Link href="/heloc-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  HELOC Calculator
                </Link>{" "}
                — Draw-period and repayment payments for your line.
              </li>
              <li>
                <Link href="/mortgage-refinance-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Mortgage Refinance Calculator
                </Link>{" "}
                — Cash-out and rate-and-term refinance comparison.
              </li>
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}

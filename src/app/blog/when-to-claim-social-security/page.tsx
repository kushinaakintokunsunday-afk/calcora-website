import type { Metadata } from "next";
import Link from "next/link";
import { FAQSchema, BreadcrumbListSchema } from "@/components/Schema";

export const metadata: Metadata = {
  title: "When to Claim Social Security: 62 vs 67 vs 70",
  description:
    "Claiming at 62 cuts benefits about 30%; waiting to 70 adds 24%. See the break-even math, survivor effects and how to decide your age.",
};

const breadcrumbs = [
  { name: "Home", url: "https://calcora.website" },
  { name: "Blog", url: "https://calcora.website/blog" },
  {
    name: "When to Claim Social Security",
    url: "https://calcora.website/blog/when-to-claim-social-security",
  },
];

const faqs = [
  {
    question: "Should I claim Social Security at 62 or wait?",
    answer:
      "Claiming at 62 permanently reduces your benefit by about 30% (for a full retirement age of 67). Waiting to 70 increases it by 24% over the full-retirement amount. Neither is universally right: health, longevity, spousal benefits and other income decide it. The break-even between 62 and 67 typically lands in the late 70s.",
  },
  {
    question: "How much do I lose by claiming early?",
    answer:
      "For a $2,000 benefit at full retirement age (67), claiming at 62 pays $1,400 a month — a permanent $600 reduction before cost-of-living adjustments. That reduction also shrinks any survivor benefit your spouse could later claim on your record.",
  },
  {
    question: "Does waiting to 70 really pay off?",
    answer:
      "Delayed retirement credits add 8% per year past full retirement age, up to 70. A $2,000 benefit becomes $2,480 a month at 70. By age 85, claiming at 70 collects about $446,400 versus $386,400 from claiming at 62 — and the higher amount keeps growing with cost-of-living adjustments for life.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. Calcora calculators are free and run entirely in your browser. Enter your estimated full-retirement benefit to compare claiming ages 62 through 70.",
  },
];

export default function WhenToClaimSocialSecurityPost() {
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
              When to Claim Social Security
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="text-4xl font-bold text-[#1E3A5F] sm:text-5xl">
              When to Claim Social Security: 62 vs 67 vs 70
            </h1>
            <div className="mt-4 flex items-center gap-3 text-sm text-text-muted">
              <time dateTime="2026-12-15">December 15, 2026</time>
              <span aria-hidden="true">&middot;</span>
              <span>6 min read</span>
            </div>
          </header>

          <div className="space-y-8 text-text-primary leading-relaxed">
            <p className="text-lg">
              Social Security is one of the few decisions you cannot undo, and the claiming age swings lifetime
              income by tens of thousands of dollars. The right answer depends on health and household — but
              first, the arithmetic everyone should see.
            </p>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">What each claiming age pays</h2>
              <p>
                Assume a benefit of <strong>$2,000 a month at full retirement age (67)</strong> — the age for
                anyone born in 1960 or later. The statutory adjustments then give:
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-6 text-text-secondary">
                <li>
                  <strong>Age 62:</strong> $1,400/month (about 30% lower, permanently)
                </li>
                <li>
                  <strong>Age 67:</strong> $2,000/month (100%)
                </li>
                <li>
                  <strong>Age 70:</strong> $2,480/month (24% higher, the maximum)
                </li>
              </ul>
              <p className="mt-3">
                Early claiming is reduced by 5/9 of 1% per month for the first 36 months, then 5/12 of 1% after
                that. Delaying past 67 earns 2/3 of 1% per month — 8% a year — until 70, when credits stop.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">Break-even, honestly</h2>
              <p>
                Claiming at 62 collects five years of checks that waiters forgo: about $84,000 on this example.
                The higher benefit from waiting ($600 more a month from 67) repays that around <strong>age 79</strong>.
                Every year lived beyond the break-even is pure gain — and the gain compounds with cost-of-living
                adjustments for life. By age 85, the cumulative totals (before COLA) are roughly{" "}
                <strong>$386,400 at 62</strong>, <strong>$432,000 at 67</strong>, and{" "}
                <strong>$446,400 at 70</strong>.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">The factors the math misses</h2>
              <ul className="list-disc space-y-2 pl-6 text-text-secondary">
                <li>
                  <strong>Health and family longevity.</strong> In good health with long-lived parents, delay
                  leans strongly favorable. With a serious diagnosis, claiming early is often correct.
                </li>
                <li>
                  <strong>Survivor benefits.</strong> The higher earner delaying to 70 also raises the survivor
                  benefit a spouse can claim later — often the most valuable household protection of all.
                </li>
                <li>
                  <strong>Work and taxes.</strong> Claiming while still working can reduce benefits temporarily
                  (the earnings test, reconciled later), and benefits are partially taxable depending on other
                  income.
                </li>
                <li>
                  <strong>Liquidity.</strong> Needing income at 62 for essentials is a valid reason that no
                  break-even chart overrides.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-2xl font-semibold text-[#1E3A5F]">Decide with your own numbers</h2>
              <p>
                Find your estimated benefit at full retirement age on your Social Security statement (ssa.gov),
                then run each claiming age through our{" "}
                <Link href="/social-security-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Social Security Claiming Calculator
                </Link>{" "}
                to compare monthly amounts and cumulative totals to 85. This is general education, not personal
                advice — a fiduciary planner can model taxes, spousal strategies and pension interactions that a
                calculator cannot.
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
                <Link href="/social-security-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Social Security Claiming Calculator
                </Link>{" "}
                — Monthly benefits at 62–70 and totals to age 85.
              </li>
              <li>
                <Link href="/retirement-calculator/" className="font-medium text-[#1E3A5F] hover:underline">
                  Retirement Calculator
                </Link>{" "}
                — Project savings growth alongside benefits.
              </li>
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}

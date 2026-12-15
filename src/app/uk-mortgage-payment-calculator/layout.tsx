import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UK Mortgage Payment Calculator",
  description: "Estimate UK mortgage repayments by loan-to-value, interest rate and term. Covers product fees, early repayment charges, stamp duty and repayment types.",
  alternates: { canonical: "https://calcora.website/uk-mortgage-payment-calculator/" },
  openGraph: {
    title: "UK Mortgage Payment Calculator",
    description: "Estimate UK mortgage repayments by loan-to-value, interest rate and term. Covers product fees, early repayment charges, stamp duty and repayment types.",
    url: "https://calcora.website/uk-mortgage-payment-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

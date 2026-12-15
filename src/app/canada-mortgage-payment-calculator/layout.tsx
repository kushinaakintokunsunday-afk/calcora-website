import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Canada Mortgage Payment Calculator",
  description: "Calculate Canadian mortgage payments with down payment, interest rate and amortization. Covers CMHC insurance, the stress test and closing costs.",
  alternates: { canonical: "https://calcora.website/canada-mortgage-payment-calculator/" },
  openGraph: {
    title: "Canada Mortgage Payment Calculator",
    description: "Calculate Canadian mortgage payments with down payment, interest rate and amortization. Covers CMHC insurance, the stress test and closing costs.",
    url: "https://calcora.website/canada-mortgage-payment-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

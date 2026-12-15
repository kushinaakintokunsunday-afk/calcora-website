import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Loan Calculator",
  description: "Calculate monthly payments, total interest, and a payoff schedule for any personal loan.",
  alternates: { canonical: "https://calcora.website/personal-loan-calculator/" },
  openGraph: {
    title: "Personal Loan Calculator",
    description: "Calculate monthly payments, total interest, and a payoff schedule for any personal loan.",
    url: "https://calcora.website/personal-loan-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

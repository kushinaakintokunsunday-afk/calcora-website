import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Payoff Calculator",
  description: "See how extra monthly payments shorten your mortgage. Months and interest saved when you pay more than the minimum.",
  alternates: { canonical: "https://calcora.website/mortgage-payoff-calculator/" },
  openGraph: {
    title: "Mortgage Payoff Calculator",
    description: "See how extra monthly payments shorten your mortgage. Months and interest saved when you pay more than the minimum.",
    url: "https://calcora.website/mortgage-payoff-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

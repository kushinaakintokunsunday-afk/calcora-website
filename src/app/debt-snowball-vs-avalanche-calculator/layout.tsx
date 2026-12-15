import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Debt Snowball vs Avalanche Calculator",
  description: "Simulate snowball and avalanche payoff strategies on your actual debts and compare months to debt-free and total interest paid.",
  alternates: { canonical: "https://calcora.website/debt-snowball-vs-avalanche-calculator/" },
  openGraph: {
    title: "Debt Snowball vs Avalanche Calculator",
    description: "Simulate snowball and avalanche payoff strategies on your actual debts and compare months to debt-free and total interest paid.",
    url: "https://calcora.website/debt-snowball-vs-avalanche-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

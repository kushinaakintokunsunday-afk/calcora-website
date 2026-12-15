import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Debt Payoff Calculator",
  description: "Compare avalanche vs snowball strategies and see how fast you can become debt-free.",
  alternates: { canonical: "https://calcora.website/debt-payoff-calculator/" },
  openGraph: {
    title: "Debt Payoff Calculator",
    description: "Compare avalanche vs snowball strategies and see how fast you can become debt-free.",
    url: "https://calcora.website/debt-payoff-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

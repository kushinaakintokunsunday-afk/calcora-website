import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Credit Card Payoff Calculator",
  description: "See how long it takes to pay off your credit card balance and how much interest you will pay.",
  alternates: { canonical: "https://calcora.website/credit-card-payoff-calculator/" },
  openGraph: {
    title: "Credit Card Payoff Calculator",
    description: "See how long it takes to pay off your credit card balance and how much interest you will pay.",
    url: "https://calcora.website/credit-card-payoff-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

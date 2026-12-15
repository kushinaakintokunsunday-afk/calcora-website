import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Savings Goal Calculator",
  description: "Find out how long it takes to reach a savings goal with monthly contributions and interest, or how much to save each month.",
  alternates: { canonical: "https://calcora.website/savings-goal-calculator/" },
  openGraph: {
    title: "Savings Goal Calculator",
    description: "Find out how long it takes to reach a savings goal with monthly contributions and interest, or how much to save each month.",
    url: "https://calcora.website/savings-goal-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

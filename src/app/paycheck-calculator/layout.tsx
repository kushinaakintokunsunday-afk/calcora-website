import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paycheck Calculator",
  description: "Estimate your take-home pay after federal tax, state tax, and other deductions.",
  alternates: { canonical: "https://calcora.website/paycheck-calculator/" },
  openGraph: {
    title: "Paycheck Calculator",
    description: "Estimate your take-home pay after federal tax, state tax, and other deductions.",
    url: "https://calcora.website/paycheck-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

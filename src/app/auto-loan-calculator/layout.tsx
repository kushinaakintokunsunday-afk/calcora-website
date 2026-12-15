import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auto Loan Calculator",
  description: "Estimate monthly car payments, total interest, and see a full amortization schedule for your auto loan.",
  alternates: { canonical: "https://calcora.website/auto-loan-calculator/" },
  openGraph: {
    title: "Auto Loan Calculator",
    description: "Estimate monthly car payments, total interest, and see a full amortization schedule for your auto loan.",
    url: "https://calcora.website/auto-loan-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

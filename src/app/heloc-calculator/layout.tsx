import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HELOC Calculator",
  description: "Estimate HELOC interest-only draw payments and the repayment-phase payment on the amount you have drawn from your credit line.",
  alternates: { canonical: "https://calcora.website/heloc-calculator/" },
  openGraph: {
    title: "HELOC Calculator",
    description: "Estimate HELOC interest-only draw payments and the repayment-phase payment on the amount you have drawn from your credit line.",
    url: "https://calcora.website/heloc-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

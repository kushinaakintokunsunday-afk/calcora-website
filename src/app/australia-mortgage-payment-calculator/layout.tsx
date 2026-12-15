import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Australia Mortgage Payment Calculator",
  description: "Estimate monthly Australian home loan repayments with deposit, interest rate and loan term. Includes guidance on LMI, stamp duty and offset accounts.",
  alternates: { canonical: "https://calcora.website/australia-mortgage-payment-calculator/" },
  openGraph: {
    title: "Australia Mortgage Payment Calculator",
    description: "Estimate monthly Australian home loan repayments with deposit, interest rate and loan term. Includes guidance on LMI, stamp duty and offset accounts.",
    url: "https://calcora.website/australia-mortgage-payment-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

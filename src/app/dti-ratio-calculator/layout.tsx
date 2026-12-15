import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Debt-to-Income (DTI) Ratio Calculator",
  description: "Calculate your debt-to-income ratio and see whether your monthly debt load is within healthy lending limits.",
  alternates: { canonical: "https://calcora.website/dti-ratio-calculator/" },
  openGraph: {
    title: "Debt-to-Income (DTI) Ratio Calculator",
    description: "Calculate your debt-to-income ratio and see whether your monthly debt load is within healthy lending limits.",
    url: "https://calcora.website/dti-ratio-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

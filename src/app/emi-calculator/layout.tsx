import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EMI Calculator",
  description: "Compute equated monthly installments for any loan with a detailed amortization breakdown.",
  alternates: { canonical: "https://calcora.website/emi-calculator/" },
  openGraph: {
    title: "EMI Calculator",
    description: "Compute equated monthly installments for any loan with a detailed amortization breakdown.",
    url: "https://calcora.website/emi-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

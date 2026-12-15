import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loan Comparison Calculator",
  description: "Compare two loan offers side by side: monthly payments, total interest, fees, and total cost over the life of each loan.",
  alternates: { canonical: "https://calcora.website/loan-comparison-calculator/" },
  openGraph: {
    title: "Loan Comparison Calculator",
    description: "Compare two loan offers side by side: monthly payments, total interest, fees, and total cost over the life of each loan.",
    url: "https://calcora.website/loan-comparison-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

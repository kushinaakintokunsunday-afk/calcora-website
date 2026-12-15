import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loan Affordability Calculator",
  description: "Find out how much you can borrow based on your monthly budget and interest rate.",
  alternates: { canonical: "https://calcora.website/loan-affordability-calculator/" },
  openGraph: {
    title: "Loan Affordability Calculator",
    description: "Find out how much you can borrow based on your monthly budget and interest rate.",
    url: "https://calcora.website/loan-affordability-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Loan Calculator",
  description: "Estimate your federal or private student loan monthly payment, total interest, and see a full payoff schedule.",
  alternates: { canonical: "https://calcora.website/student-loan-calculator/" },
  openGraph: {
    title: "Student Loan Calculator",
    description: "Estimate your federal or private student loan monthly payment, total interest, and see a full payoff schedule.",
    url: "https://calcora.website/student-loan-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

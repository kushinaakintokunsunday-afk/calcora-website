import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Much House Can I Afford on a $100k Salary?",
  description: "A $100,000 salary supports roughly $300k-$350k of house under the 28/36 rule. See the exact payment-based ceiling with your debts and down payment.",
  alternates: { canonical: "https://calcora.website/how-much-house-can-i-afford-100k-salary/" },
  openGraph: {
    title: "How Much House Can I Afford on a $100k Salary?",
    description: "A $100,000 salary supports roughly $300k-$350k of house under the 28/36 rule. See the exact payment-based ceiling with your debts and down payment.",
    url: "https://calcora.website/how-much-house-can-i-afford-100k-salary/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

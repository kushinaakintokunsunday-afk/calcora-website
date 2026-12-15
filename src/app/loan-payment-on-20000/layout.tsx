import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loan Payment on $20,000",
  description: "Monthly payment and total interest on a $20,000 loan at any APR and term, with a balance-by-year view of what you would owe.",
  alternates: { canonical: "https://calcora.website/loan-payment-on-20000/" },
  openGraph: {
    title: "Loan Payment on $20,000",
    description: "Monthly payment and total interest on a $20,000 loan at any APR and term, with a balance-by-year view of what you would owe.",
    url: "https://calcora.website/loan-payment-on-20000/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

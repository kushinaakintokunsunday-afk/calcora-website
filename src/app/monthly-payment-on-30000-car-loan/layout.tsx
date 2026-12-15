import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Monthly Payment on a $30,000 Car Loan",
  description: "Monthly payment and total interest on a $30,000 car loan, with down payment, APR and term inputs and a balance-by-year view.",
  alternates: { canonical: "https://calcora.website/monthly-payment-on-30000-car-loan/" },
  openGraph: {
    title: "Monthly Payment on a $30,000 Car Loan",
    description: "Monthly payment and total interest on a $30,000 car loan, with down payment, APR and term inputs and a balance-by-year view.",
    url: "https://calcora.website/monthly-payment-on-30000-car-loan/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

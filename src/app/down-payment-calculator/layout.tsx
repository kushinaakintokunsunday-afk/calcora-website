import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Down Payment Calculator",
  description: "Work out your down payment, loan amount, monthly payment and cash to close for any home price and deposit percentage.",
  alternates: { canonical: "https://calcora.website/down-payment-calculator/" },
  openGraph: {
    title: "Down Payment Calculator",
    description: "Work out your down payment, loan amount, monthly payment and cash to close for any home price and deposit percentage.",
    url: "https://calcora.website/down-payment-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

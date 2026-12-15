import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Down Payment on a $300,000 House",
  description: "How much cash you need for a $300,000 home: down payment options from 3% to 20%, closing costs, and the monthly payment each scenario produces.",
  alternates: { canonical: "https://calcora.website/down-payment-on-300k-house/" },
  openGraph: {
    title: "Down Payment on a $300,000 House",
    description: "How much cash you need for a $300,000 home: down payment options from 3% to 20%, closing costs, and the monthly payment each scenario produces.",
    url: "https://calcora.website/down-payment-on-300k-house/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Payment on a $400,000 Loan",
  description: "See the monthly payment and total interest on a $400,000 mortgage at today's rates, for 15, 20 and 30 year terms.",
  alternates: { canonical: "https://calcora.website/mortgage-payment-on-400k/" },
  openGraph: {
    title: "Mortgage Payment on a $400,000 Loan",
    description: "See the monthly payment and total interest on a $400,000 mortgage at today's rates, for 15, 20 and 30 year terms.",
    url: "https://calcora.website/mortgage-payment-on-400k/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

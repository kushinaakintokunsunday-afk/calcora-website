import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Calculator",
  description: "Calculate your monthly mortgage payments, total interest, and view a full amortization schedule.",
  alternates: { canonical: "https://calcora.website/mortgage-calculator/" },
  openGraph: {
    title: "Mortgage Calculator",
    description: "Calculate your monthly mortgage payments, total interest, and view a full amortization schedule.",
    url: "https://calcora.website/mortgage-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sales Tax Calculator",
  description: "Add or remove sales tax from any price instantly with our free sales tax calculator.",
  alternates: { canonical: "https://calcora.website/sales-tax-calculator/" },
  openGraph: {
    title: "Sales Tax Calculator",
    description: "Add or remove sales tax from any price instantly with our free sales tax calculator.",
    url: "https://calcora.website/sales-tax-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

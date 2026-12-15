import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VAT / Sales Tax Calculator",
  description: "Add or remove VAT from any price. Supports UK, EU, and custom tax rates.",
  alternates: { canonical: "https://calcora.website/vat-calculator/" },
  openGraph: {
    title: "VAT / Sales Tax Calculator",
    description: "Add or remove VAT from any price. Supports UK, EU, and custom tax rates.",
    url: "https://calcora.website/vat-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

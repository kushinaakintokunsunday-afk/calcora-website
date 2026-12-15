import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amortization Calculator",
  description: "Generate a complete loan amortization schedule showing every principal and interest payment over the life of the loan.",
  alternates: { canonical: "https://calcora.website/amortization-calculator/" },
  openGraph: {
    title: "Amortization Calculator",
    description: "Generate a complete loan amortization schedule showing every principal and interest payment over the life of the loan.",
    url: "https://calcora.website/amortization-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

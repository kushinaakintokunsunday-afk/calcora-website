import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compound Interest Calculator",
  description: "See how your money grows over time with compound interest. View year-by-year breakdowns.",
  alternates: { canonical: "https://calcora.website/compound-interest-calculator/" },
  openGraph: {
    title: "Compound Interest Calculator",
    description: "See how your money grows over time with compound interest. View year-by-year breakdowns.",
    url: "https://calcora.website/compound-interest-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

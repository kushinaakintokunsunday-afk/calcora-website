import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Percentage Calculator",
  description: "Calculate percentages, percentage changes, and convert between fractions and percentages.",
  alternates: { canonical: "https://calcora.website/percentage-calculator/" },
  openGraph: {
    title: "Percentage Calculator",
    description: "Calculate percentages, percentage changes, and convert between fractions and percentages.",
    url: "https://calcora.website/percentage-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

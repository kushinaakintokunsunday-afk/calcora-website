import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compound Savings Calculator",
  description: "Project how your savings grow when you add money monthly and earn compounding interest, year after year.",
  alternates: { canonical: "https://calcora.website/compound-savings-calculator/" },
  openGraph: {
    title: "Compound Savings Calculator",
    description: "Project how your savings grow when you add money monthly and earn compounding interest, year after year.",
    url: "https://calcora.website/compound-savings-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

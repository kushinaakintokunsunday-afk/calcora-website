import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hourly Wage Calculator",
  description: "Convert your hourly rate into annual, monthly, biweekly, and weekly pay based on hours worked per week.",
  alternates: { canonical: "https://calcora.website/hourly-wage-calculator/" },
  openGraph: {
    title: "Hourly Wage Calculator",
    description: "Convert your hourly rate into annual, monthly, biweekly, and weekly pay based on hours worked per week.",
    url: "https://calcora.website/hourly-wage-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

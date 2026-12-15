import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Simple Interest Calculator",
  description: "Calculate simple interest on any loan or investment with clear principal, rate, and time inputs.",
  alternates: { canonical: "https://calcora.website/simple-interest-calculator/" },
  openGraph: {
    title: "Simple Interest Calculator",
    description: "Calculate simple interest on any loan or investment with clear principal, rate, and time inputs.",
    url: "https://calcora.website/simple-interest-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

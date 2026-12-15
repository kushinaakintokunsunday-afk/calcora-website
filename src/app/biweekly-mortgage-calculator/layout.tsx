import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biweekly Mortgage Calculator",
  description: "See how a biweekly payment schedule shrinks your mortgage term and saves thousands in interest.",
  alternates: { canonical: "https://calcora.website/biweekly-mortgage-calculator/" },
  openGraph: {
    title: "Biweekly Mortgage Calculator",
    description: "See how a biweekly payment schedule shrinks your mortgage term and saves thousands in interest.",
    url: "https://calcora.website/biweekly-mortgage-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

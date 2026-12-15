import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "15 vs 30 Year Mortgage Calculator",
  description: "Compare a 15-year and 30-year mortgage side by side: monthly payment, total interest and how much the shorter term saves you.",
  alternates: { canonical: "https://calcora.website/15-vs-30-year-mortgage-calculator/" },
  openGraph: {
    title: "15 vs 30 Year Mortgage Calculator",
    description: "Compare a 15-year and 30-year mortgage side by side: monthly payment, total interest and how much the shorter term saves you.",
    url: "https://calcora.website/15-vs-30-year-mortgage-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HSA Calculator",
  description: "Project your Health Savings Account growth with your own and employer contributions, and estimate the income tax you save each year.",
  alternates: { canonical: "https://calcora.website/hsa-calculator/" },
  openGraph: {
    title: "HSA Calculator",
    description: "Project your Health Savings Account growth with your own and employer contributions, and estimate the income tax you save each year.",
    url: "https://calcora.website/hsa-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

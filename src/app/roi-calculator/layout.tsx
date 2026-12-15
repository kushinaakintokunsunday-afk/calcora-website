import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ROI Calculator",
  description: "Calculate your return on investment (ROI) and annualized rate for any stock, property, or other investment.",
  alternates: { canonical: "https://calcora.website/roi-calculator/" },
  openGraph: {
    title: "ROI Calculator",
    description: "Calculate your return on investment (ROI) and annualized rate for any stock, property, or other investment.",
    url: "https://calcora.website/roi-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

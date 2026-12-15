import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CAGR Calculator",
  description: "Calculate the compound annual growth rate of an investment from its start and end values over any period.",
  alternates: { canonical: "https://calcora.website/cagr-calculator/" },
  openGraph: {
    title: "CAGR Calculator",
    description: "Calculate the compound annual growth rate of an investment from its start and end values over any period.",
    url: "https://calcora.website/cagr-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roth vs Traditional 401(k) Calculator",
  description: "Compare Roth and traditional 401(k) contributions after tax at retirement, based on your current and expected future tax brackets.",
  alternates: { canonical: "https://calcora.website/roth-vs-traditional-calculator/" },
  openGraph: {
    title: "Roth vs Traditional 401(k) Calculator",
    description: "Compare Roth and traditional 401(k) contributions after tax at retirement, based on your current and expected future tax brackets.",
    url: "https://calcora.website/roth-vs-traditional-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

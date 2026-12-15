import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CD Calculator",
  description: "Calculate the maturity value and interest earned on a certificate of deposit with monthly or annual compounding.",
  alternates: { canonical: "https://calcora.website/cd-calculator/" },
  openGraph: {
    title: "CD Calculator",
    description: "Calculate the maturity value and interest earned on a certificate of deposit with monthly or annual compounding.",
    url: "https://calcora.website/cd-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

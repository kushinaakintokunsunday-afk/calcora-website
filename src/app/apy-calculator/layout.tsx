import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "APY Calculator",
  description: "Convert APR to APY, see how compounding frequency boosts your effective annual yield, and compare earnings.",
  alternates: { canonical: "https://calcora.website/apy-calculator/" },
  openGraph: {
    title: "APY Calculator",
    description: "Convert APR to APY, see how compounding frequency boosts your effective annual yield, and compare earnings.",
    url: "https://calcora.website/apy-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

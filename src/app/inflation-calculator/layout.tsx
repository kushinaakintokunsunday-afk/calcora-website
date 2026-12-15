import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inflation Calculator",
  description: "Find out what your money will be worth in the future or what past amounts equal today.",
  alternates: { canonical: "https://calcora.website/inflation-calculator/" },
  openGraph: {
    title: "Inflation Calculator",
    description: "Find out what your money will be worth in the future or what past amounts equal today.",
    url: "https://calcora.website/inflation-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

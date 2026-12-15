import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rent vs Buy Calculator",
  description: "Compare the true cost of renting versus buying over any time horizon, including appreciation, down payment opportunity cost and rent growth.",
  alternates: { canonical: "https://calcora.website/rent-vs-buy-calculator/" },
  openGraph: {
    title: "Rent vs Buy Calculator",
    description: "Compare the true cost of renting versus buying over any time horizon, including appreciation, down payment opportunity cost and rent growth.",
    url: "https://calcora.website/rent-vs-buy-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

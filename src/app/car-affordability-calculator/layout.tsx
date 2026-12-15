import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Car Affordability Calculator",
  description: "Find the maximum car price you can afford based on your monthly budget, down payment, and loan term.",
  alternates: { canonical: "https://calcora.website/car-affordability-calculator/" },
  openGraph: {
    title: "Car Affordability Calculator",
    description: "Find the maximum car price you can afford based on your monthly budget, down payment, and loan term.",
    url: "https://calcora.website/car-affordability-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

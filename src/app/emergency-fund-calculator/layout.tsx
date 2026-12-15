import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Emergency Fund Calculator",
  description: "Find out how much to keep in your emergency fund and how long it takes to build it with your monthly savings.",
  alternates: { canonical: "https://calcora.website/emergency-fund-calculator/" },
  openGraph: {
    title: "Emergency Fund Calculator",
    description: "Find out how much to keep in your emergency fund and how long it takes to build it with your monthly savings.",
    url: "https://calcora.website/emergency-fund-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

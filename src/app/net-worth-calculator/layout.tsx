import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Net Worth Calculator",
  description: "Add up your assets, subtract your debts, and track exactly where your money stands today.",
  alternates: { canonical: "https://calcora.website/net-worth-calculator/" },
  openGraph: {
    title: "Net Worth Calculator",
    description: "Add up your assets, subtract your debts, and track exactly where your money stands today.",
    url: "https://calcora.website/net-worth-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

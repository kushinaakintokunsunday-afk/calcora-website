import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tax Bracket Calculator",
  description: "See which federal tax bracket you fall into — and exactly how much you owe — using the latest IRS brackets.",
  alternates: { canonical: "https://calcora.website/tax-bracket-calculator/" },
  openGraph: {
    title: "Tax Bracket Calculator",
    description: "See which federal tax bracket you fall into — and exactly how much you owe — using the latest IRS brackets.",
    url: "https://calcora.website/tax-bracket-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

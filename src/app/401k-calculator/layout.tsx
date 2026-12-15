import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "401(k) Calculator",
  description: "Project your 401(k) balance by age, including employee contributions and employer match, with compound growth.",
  alternates: { canonical: "https://calcora.website/401k-calculator/" },
  openGraph: {
    title: "401(k) Calculator",
    description: "Project your 401(k) balance by age, including employee contributions and employer match, with compound growth.",
    url: "https://calcora.website/401k-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

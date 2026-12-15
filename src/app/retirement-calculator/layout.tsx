import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Retirement Calculator",
  description: "Project your retirement savings and see how contributions grow over decades.",
  alternates: { canonical: "https://calcora.website/retirement-calculator/" },
  openGraph: {
    title: "Retirement Calculator",
    description: "Project your retirement savings and see how contributions grow over decades.",
    url: "https://calcora.website/retirement-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

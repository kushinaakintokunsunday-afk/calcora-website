import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Refinance Calculator",
  description: "Compare your current mortgage to a new refinance offer and find the break-even point on closing costs.",
  alternates: { canonical: "https://calcora.website/mortgage-refinance-calculator/" },
  openGraph: {
    title: "Mortgage Refinance Calculator",
    description: "Compare your current mortgage to a new refinance offer and find the break-even point on closing costs.",
    url: "https://calcora.website/mortgage-refinance-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

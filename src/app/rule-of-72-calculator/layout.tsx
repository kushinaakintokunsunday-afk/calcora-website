import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rule of 72 Calculator",
  description: "Estimate how long it takes your money to double with the Rule of 72, or what return you need to double by a target date.",
  alternates: { canonical: "https://calcora.website/rule-of-72-calculator/" },
  openGraph: {
    title: "Rule of 72 Calculator",
    description: "Estimate how long it takes your money to double with the Rule of 72, or what return you need to double by a target date.",
    url: "https://calcora.website/rule-of-72-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

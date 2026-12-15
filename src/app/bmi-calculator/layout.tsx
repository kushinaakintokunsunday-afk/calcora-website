import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BMI Calculator",
  description: "Calculate your Body Mass Index using metric or imperial units. Know your category instantly.",
  alternates: { canonical: "https://calcora.website/bmi-calculator/" },
  openGraph: {
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index using metric or imperial units. Know your category instantly.",
    url: "https://calcora.website/bmi-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

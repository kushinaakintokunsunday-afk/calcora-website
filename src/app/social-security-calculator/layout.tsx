import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Social Security Claiming Calculator",
  description: "Compare monthly Social Security benefits at claim ages 62 to 70 and the total collected by age 85, using standard early and delayed adjustments.",
  alternates: { canonical: "https://calcora.website/social-security-calculator/" },
  openGraph: {
    title: "Social Security Claiming Calculator",
    description: "Compare monthly Social Security benefits at claim ages 62 to 70 and the total collected by age 85, using standard early and delayed adjustments.",
    url: "https://calcora.website/social-security-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

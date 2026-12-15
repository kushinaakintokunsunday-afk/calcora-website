import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calorie Calculator",
  description: "Find your daily calorie needs based on the Mifflin-St Jeor equation. Get targets for weight loss or gain.",
  alternates: { canonical: "https://calcora.website/calorie-calculator/" },
  openGraph: {
    title: "Calorie Calculator",
    description: "Find your daily calorie needs based on the Mifflin-St Jeor equation. Get targets for weight loss or gain.",
    url: "https://calcora.website/calorie-calculator/",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

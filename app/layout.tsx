import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pushpendra Singh Parihar — Data Visualization & Analytics",
  description:
    "Portfolio of Pushpendra Singh Parihar — Data Visualization & Analytics student skilled in Python, Tableau, Pandas, and building ETL pipelines for real-world datasets.",
  keywords: ["data analytics", "tableau", "python", "portfolio", "data visualization"],
  openGraph: {
    title: "Pushpendra Singh Parihar — Data Visualization & Analytics",
    description:
      "Portfolio showcasing Tableau dashboards, Python ETL pipelines, and data-driven insights across agricultural and renewable energy datasets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

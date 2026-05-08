import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saiteja Sathiraju | AI/ML Engineer",
  description:
    "AI/ML Engineer at ParadigmIT. Tech Bharat AI Fellow, Government of India. Building production-grade ML systems — revenue forecasting at scale, NLP for AP governance, analytics agents with Google as stakeholder. Represented AP Government at India AI Impact Summit 2026, New Delhi.",
  keywords: [
    "AI/ML Engineer",
    "Saiteja Sathiraju",
    "ParadigmIT",
    "Tech Bharat AI Fellowship",
    "Machine Learning",
    "Prophet",
    "Time Series Forecasting",
    "NLP",
    "India AI Impact Summit 2026",
  ],
  authors: [{ name: "Saiteja Sathiraju", url: "https://linkedin.com/in/saiteja-sathiraju" }],
  openGraph: {
    title: "Saiteja Sathiraju | AI/ML Engineer",
    description:
      "Production-grade AI for governments and enterprises. Tech Bharat AI Fellow. India AI Impact Summit 2026.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

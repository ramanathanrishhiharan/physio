import type { Metadata } from "next";
import { Caveat, Manrope, Newsreader } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const display = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--font-newsreader" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const hand = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Physio Tree | Physiotherapy in Sri Jayawardenepura Kotte",
  description: "Personal physiotherapy and holistic medicine to help you move better.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${hand.variable}`}>
      
      <body>{children}</body>
    </html>
  );
}
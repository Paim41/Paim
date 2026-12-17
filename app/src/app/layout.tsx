import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Outfit({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Paim Home",
  description: "A place for my work, ideas, and creations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={[display.variable, body.variable].join(" ")}><body><div className="site-shell"><SiteHeader/>{children}<SiteFooter/></div></body></html>;
}

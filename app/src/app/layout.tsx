import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAIM | Personal project hub",
  description: "A place for my work, ideas, and creations.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

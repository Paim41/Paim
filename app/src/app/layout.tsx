import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAIM OS — Development preview",
  description: "PAIM OS foundation initialization preview.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 antialiased">{children}</body>
    </html>
  );
}

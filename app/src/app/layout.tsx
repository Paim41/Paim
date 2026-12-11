import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAIM OS | Digital headquarters",
  description: "Explore the public PAIM OS project orbit.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=sessionStorage.getItem('paim-os-boot-seen');var e=localStorage.getItem('paim-os-appearance')==='eco';document.documentElement.dataset.boot=!s&&!e&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&location.pathname==='/'?'show':'skip'}catch{document.documentElement.dataset.boot='show'}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

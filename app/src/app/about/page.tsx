import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "About | PAIM", description: "About PAIM, a personal hub for work, ideas, and digital creations." };

export default function AboutPage() {
  return <div className="site-shell about-page"><SiteHeader/><main className="interior-main"><section className="about-stage" aria-labelledby="about-title"><div className="about-copy"><h1 id="about-title">About PAIM</h1><p>I’m Paim, a tech and creative builder who enjoys turning ideas into useful digital projects.</p><p>PAIM is my personal hub for work, ideas, and creations. It connects the projects I share publicly and offers a limited glimpse of what I build privately.</p></div><div className="about-mascot-wrap"><Image src="/brand/paim-mascot.webp" alt="PAIM's human chibi mascot in a black suit" width={510} height={680}/></div></section></main><SiteFooter/></div>;
}

import Image from "next/image";
import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

function ArrowRight() { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11.5M11.5 5.5 16 10l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>; }

export default function Home() {
  return <div className="site-shell home-shell">
    <SiteHeader />
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy"><h1 id="hero-title">One place for{" "}<br/><span>what I build.</span></h1><p>PAIM is my personal project hub — a space for my work, ideas, and creations, from public projects to private builds.</p><Link className="clay-button primary-button" href="/projects">Explore Projects <ArrowRight/></Link></div>
        <div className="hero-art"><div className="hero-accent a" aria-hidden="true"/><div className="hero-accent b" aria-hidden="true"/><div className="hero-accent c" aria-hidden="true"/><Image className="hero-mascot" src="/brand/paim-mascot.webp" alt="PAIM's human chibi mascot in a black suit" width={510} height={680} priority/></div>
      </section>
      <section className="projects-section" aria-labelledby="projects-title"><div className="section-heading"><h2 id="projects-title">Featured Projects</h2><p>A selection of my projects, from public destinations to private spaces.</p></div><ProjectGrid/></section>
    </main>
    <SiteFooter/>
  </div>;
}

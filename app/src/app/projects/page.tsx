import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Projects | PAIM", description: "Explore PAIM's public projects and a limited view of private work." };

export default function ProjectsPage() {
  return <div className="site-shell projects-page"><SiteHeader/><main className="interior-main"><header className="interior-intro"><h1>Projects</h1><p>Explore my public work and a small glimpse of private builds.</p></header><ProjectGrid headingLevel="h2"/></main><SiteFooter/></div>;
}

import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata: Metadata = { title: "Paim Projects", description: "Explore Paim’s public projects and a limited view of private work." };

export default function ProjectsPage() {
  return <main className="interior-main projects-page"><header className="interior-intro"><h1>Projects</h1><p>Explore my public work and a small glimpse of private builds.</p></header><ProjectGrid headingLevel="h2"/></main>;
}

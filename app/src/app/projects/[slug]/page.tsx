import { notFound } from "next/navigation";
import { WorkspaceShell } from "@/components/WorkspaceShell";
import { publicProjects } from "@/dictionaries/projects";

export function generateStaticParams() {
  return publicProjects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!publicProjects.some((project) => project.slug === slug)) notFound();
  return <WorkspaceShell />;
}

import { notFound } from "next/navigation";
import { WorkspaceShell } from "@/components/WorkspaceShell";
import { publicProjects } from "@/dictionaries/projects";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = publicProjects.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: `${project.name} | PAIM OS`, description: project.text.en.description };
}

export function generateStaticParams() {
  return publicProjects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!publicProjects.some((project) => project.slug === slug)) notFound();
  return <WorkspaceShell />;
}

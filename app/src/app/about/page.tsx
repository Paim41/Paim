import type { Metadata } from "next";
import { WorkspaceShell } from "@/components/WorkspaceShell";

export const metadata: Metadata = { title: "About | PAIM OS", description: "Learn about the PAIM OS personal digital headquarters." };
export default function AboutPage() { return <WorkspaceShell />; }

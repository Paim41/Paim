import type { Metadata } from "next";
import { WorkspaceShell } from "@/components/WorkspaceShell";

export const metadata: Metadata = { title: "Project Library | PAIM OS", description: "Browse public PAIM OS projects and concepts." };
export default function LibraryPage() { return <WorkspaceShell />; }

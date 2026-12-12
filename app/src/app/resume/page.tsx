import type { Metadata } from "next";
import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Resume | PAIM", description: "View the original two-page PAIM resume." };

export default function ResumePage() {
  const documentAvailable = existsSync(join(process.cwd(), "public", "resume", "fahim_resume.pdf"));
  return <div className="site-shell resume-page"><SiteHeader/><main className="interior-main"><header className="interior-intro resume-intro"><h1>Resume</h1><p>View both pages below or open the original PDF for selectable text.</p>{documentAvailable && <div className="resume-actions"><a className="clay-button primary-button" href="/resume/fahim_resume.pdf" target="_blank" rel="noopener noreferrer">Open PDF</a><a className="clay-button light-button" href="/resume/fahim_resume.pdf" download="PAIM-resume.pdf">Download PDF</a></div>}</header>{documentAvailable ? <div className="resume-pages" aria-label="Two-page resume"><figure><figcaption>Page 1 of 2</figcaption><div className="resume-page-scroll"><Image src="/resume/page-1.webp" alt="Resume document page one of two" width={1132} height={1600} unoptimized priority/></div></figure><figure><figcaption>Page 2 of 2</figcaption><div className="resume-page-scroll"><Image src="/resume/page-2.webp" alt="Resume document page two of two" width={1132} height={1600} unoptimized/></div></figure></div> : <p className="resume-unavailable">The original resume is unavailable in this build. The owner must supply the approved document before publication.</p>}</main><SiteFooter/></div>;
}

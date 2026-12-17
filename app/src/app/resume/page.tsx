import type { Metadata } from "next";
import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";

export const metadata: Metadata = { title: "Paim Resume", description: "Professional resume for Paim." };

export default function ResumePage() {
  const documentAvailable = existsSync(join(process.cwd(), "public", "resume", "fahim_resume.pdf"));
  return <main className="interior-main resume-page">{documentAvailable ? <><header className="interior-intro resume-intro"><h1>Resume</h1><p>View both pages below or open the original PDF for selectable text.</p><div className="resume-actions"><a className="clay-button primary-button" href="/resume/fahim_resume.pdf" target="_blank" rel="noopener noreferrer">Open PDF</a><a className="clay-button light-button" href="/resume/fahim_resume.pdf" download="Paim-resume.pdf">Download PDF</a></div></header><div className="resume-pages" aria-label="Two-page resume"><figure><figcaption>Page 1 of 2</figcaption><div className="resume-page-scroll"><Image src="/resume/page-1.webp" alt="Resume document page one of two" width={1132} height={1600} unoptimized priority/></div></figure><figure><figcaption>Page 2 of 2</figcaption><div className="resume-page-scroll"><Image src="/resume/page-2.webp" alt="Resume document page two of two" width={1132} height={1600} unoptimized/></div></figure></div></> : <section className="resume-unavailable" aria-labelledby="resume-coming-soon-title"><h1 id="resume-coming-soon-title">Resume — Coming Soon</h1><p>My professional resume is currently being updated and will be available here soon.</p></section>}</main>;
}

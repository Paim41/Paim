import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Resume | PAIM", description: "PAIM resume page. Verified resume content is pending." };

export default function ResumePage() { return <div className="resume-page"><header className="resume-header"><Link href="/" aria-label="PAIM home"><Image src="/brand/paim-brand-logo.webp" alt="PAIM Studio" width={160} height={53} /></Link><Link className="back-link" href="/">← Back to home</Link></header><main className="resume-main"><span className="resume-kicker">Resume</span><h1>Professional profile</h1><p>Verified resume content is pending. This page will include education, skills, and experience once the approved information is available.</p><Link className="clay-button primary-button" href="/">Explore projects <span aria-hidden="true">→</span></Link></main><footer className="resume-footer">© {new Date().getFullYear()} PAIM</footer></div>; }

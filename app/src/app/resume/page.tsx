import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/MobileNav";

export const metadata: Metadata = {
  title: "Resume | PAIM",
  description: "PAIM resume page. Verified resume content is pending.",
};

const resumeNavItems = [
  { href: "/", label: "Home" },
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
];

export default function ResumePage() {
  const year = new Date().getFullYear();

  return (
    <div className="site-shell resume-shell">
      <header className="topbar">
        <div className="topbar-left">
          <Link className="brand" href="/" aria-label="PAIM home">
            <Image src="/brand/paim-brand-logo.webp" alt="PAIM Studio" width={174} height={58} priority />
          </Link>
          <span className="brand-divider" aria-hidden="true" />
        </div>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#about">About</Link>
        </nav>
        <MobileNav items={resumeNavItems} />
      </header>

      <main className="resume-main-wrap">
        <section className="resume-main" aria-labelledby="resume-heading">
          <span className="status public">Provisional Page</span>
          <h1 id="resume-heading">Professional profile</h1>
          <p>
            Verified resume content is pending. This page will include education, skills, and experience once the approved information is available.
          </p>
          <div className="resume-actions">
            <Link className="clay-button primary-button" href="/#projects">
              ← Back to projects
            </Link>
            <Link className="clay-button light-button" href="/">
              Return home
            </Link>
          </div>
        </section>
      </main>

      <div className="bottom-capsule resume-bottom">
        <div className="about-section">
          <div className="about-heading">
            <strong>Resume status</strong>
          </div>
          <p>Public placeholder only — no unverified details or downloadable resume file are published yet.</p>
        </div>
        <footer className="footer">
          <strong>PAIM</strong>
          <span>© {year} paim.my · All rights reserved.</span>
        </footer>
      </div>
    </div>
  );
}

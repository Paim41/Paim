import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/MobileNav";

function Brand() {
  return (
    <Link className="brand" href="#home" aria-label="PAIM home">
      <Image src="/brand/paim-brand-logo.webp" alt="PAIM Studio" width={174} height={58} priority />
    </Link>
  );
}

function SectionMark() {
  return (
    <span className="section-mark" aria-hidden="true">
      <i />
      <i />
    </span>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.7" />
      <ellipse cx="10" cy="10" rx="3.4" ry="7.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 10h14M4.3 6.5h11.4M4.3 13.5h11.4" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="4" y="8.5" width="12" height="9" rx="2.5" fill="currentColor" />
      <path d="M7 8.5V6a3 3 0 0 1 6 0v2.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="10" cy="13" r="1.15" fill="#f3f2f6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h11.5M11.5 5.5 16 10l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExternalActionIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="3.5" y="4.5" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9.5 10.5 16 4M11.5 4H16v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="site-shell" id="home">
      <header className="topbar">
        <div className="topbar-left">
          <Brand />
          <span className="brand-divider" aria-hidden="true" />
        </div>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="active" href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </nav>
        <MobileNav items={navItems} />
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">
              One place for<br />
              <span>what I build.</span>
            </h1>
            <p>
              PAIM is my personal project hub — a space for my work, ideas, and creations, from public projects to private builds.
            </p>
            <a className="clay-button primary-button" href="#projects">
              Explore Projects <ArrowRightIcon />
            </a>
          </div>

          <div className="hero-art">
            <div className="hero-halo" aria-hidden="true" />
            <div className="hero-accent a" aria-hidden="true" />
            <div className="hero-accent b" aria-hidden="true" />
            <div className="hero-accent c" aria-hidden="true" />
            <Image
              className="hero-mascot"
              src="/brand/paim-mascot.webp"
              alt="PAIM's human chibi mascot in a black suit"
              width={510}
              height={680}
              priority
            />
          </div>

          <svg className="hero-waves wave-back" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="waveBackGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d9ddec" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#eaecf6" stopOpacity="1" />
                <stop offset="100%" stopColor="#e8eaf4" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d="M-40 142 C 160 88, 350 184, 580 120 C 780 68, 960 146, 1180 76 C 1320 32, 1410 12, 1480 0 L 1480 240 L -40 240 Z"
              fill="url(#waveBackGrad)"
            />
          </svg>

          <svg className="hero-waves wave-front" viewBox="0 0 1440 190" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="waveFrontGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="48%" stopColor="#f2f3fa" stopOpacity="1" />
                <stop offset="100%" stopColor="#e9ebf4" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d="M-40 132 C 170 108, 340 148, 540 106 C 720 70, 880 118, 1080 96 C 1260 76, 1380 34, 1480 14 L 1480 190 L -40 190 Z"
              fill="url(#waveFrontGrad)"
            />
          </svg>
        </section>

        <section className="projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <SectionMark />
            <h2 id="projects-title">Featured Projects</h2>
            <p>A selection of my projects, from public destinations to private spaces.</p>
          </div>

          <div className="project-grid">
            <article className="project-card resume-card">
              <div className="card-copy">
                <span className="status public">
                  <GlobeIcon /> Public
                </span>
                <h3>Resume</h3>
                <p>My professional profile, including education, skills, and experience.</p>
                <Link className="clay-button light-button card-action" href="/resume">
                  View Resume <ExternalActionIcon />
                </Link>
              </div>
              <div className="resume-illustration" aria-hidden="true">
                <div className="paper paper-back" />
                <div className="paper paper-front">
                  <span className="avatar" />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </article>

            <article className="project-card land-card">
              <div className="card-copy">
                <span className="status public">
                  <GlobeIcon /> Public
                </span>
                <h3>PaimLand</h3>
                <p>A creative and interactive portfolio world.</p>
                <a
                  className="clay-button light-button card-action"
                  href="https://portfolio.paim.my"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit PaimLand <ExternalActionIcon />
                </a>
              </div>
              <div className="art-reserved" role="img" aria-label="PaimLand illustration pending">
                <div className="art-pedestal" aria-hidden="true" />
                <span>Artwork pending</span>
              </div>
            </article>

            <article className="project-card private-card home-card">
              <div className="private-copy">
                <span className="status private">
                  <LockIcon /> Private
                </span>
                <h3>Homedroid</h3>
                <p>Private access</p>
              </div>
              <div className="home-placeholder" role="img" aria-label="Temporary Homedroid icon placeholder">
                <div className="home-icon-clay" aria-hidden="true">
                  <svg viewBox="0 0 80 80" fill="none">
                    <path
                      d="M14 38.5 40 17l26 21.5V63a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V38.5Z"
                      fill="url(#homeClayFill)"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <rect x="33" y="45" width="14" height="22" rx="4" fill="#d9cbc4" />
                    <defs>
                      <linearGradient id="homeClayFill" x1="18" y1="18" x2="62" y2="66" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#e5d7cf" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <span>Icon pending</span>
              </div>
            </article>

            <article className="project-card private-card hermad-card">
              <div className="private-copy">
                <span className="status private">
                  <LockIcon /> Private
                </span>
                <h3>Hermad HQ</h3>
                <p>Private access</p>
              </div>
              <Image
                className="hermad-art"
                src="/brand/hermad-mascot-3d.webp"
                alt="Original Hermad chrome robot mascot"
                width={210}
                height={210}
              />
            </article>
          </div>
        </section>
      </main>

      <div className="bottom-capsule">
        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-heading">
            <SectionMark />
            <h2 id="about-title">About PAIM</h2>
          </div>
          <p>
            PAIM is my personal hub for work, ideas, and digital creations. It connects public projects and gives a glimpse of what I build privately.
          </p>
        </section>

        <footer className="footer">
          <strong>PAIM</strong>
          <span>© {year} paim.my · All rights reserved.</span>
        </footer>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

function GlobeIcon() { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.7"/><ellipse cx="10" cy="10" rx="3.4" ry="7.5" stroke="currentColor" strokeWidth="1.5"/><path d="M3 10h14M4.3 6.5h11.4M4.3 13.5h11.4" stroke="currentColor" strokeWidth="1.35"/></svg>; }
function LockIcon() { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="4" y="8.5" width="12" height="9" rx="2.5" fill="currentColor"/><path d="M7 8.5V6a3 3 0 0 1 6 0v2.5" stroke="currentColor" strokeWidth="2"/><circle cx="10" cy="13" r="1.15" fill="#f3f2f6"/></svg>; }
function ExternalIcon() { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3.5" y="4.5" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.8"/><path d="M9.5 10.5 16 4M11.5 4H16v4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>; }

function GitHubCard({ HeadingTag }: { HeadingTag: "h2" | "h3" }) {
  return <article className="github-card">
    <div className="github-card-copy">
      <HeadingTag>More Projects on GitHub</HeadingTag>
      <p>Explore 50+ personal projects, prototypes, and experiments in my GitHub repositories.</p>
      <a className="clay-button light-button" href="https://github.com/Paim41?tab=repositories" target="_blank" rel="noopener noreferrer">View GitHub Repositories<ExternalIcon/></a>
    </div>
    <Image className="github-card-art" src="/brand/github-clay.webp" alt="Silver clay GitHub icon" width={640} height={585}/>
  </article>;
}

export function ProjectGrid({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const HeadingTag = headingLevel;
  return <><div className="project-grid">{projects.map((project) => {
    const isPrivate = project.access === "private";
    const artClass = project.id === "resume" ? "resume-illustration" : project.id === "paimland" ? "land-art" : project.id === "homedroid" ? "home-art" : "hermad-art";
    const artwork = <Image className={artClass} src={project.image} alt={project.alt} width={project.id === "paimland" ? 720 : project.id === "resume" ? 700 : project.id === "homedroid" ? 256 : 210} height={project.id === "paimland" ? 734 : project.id === "resume" ? 700 : project.id === "homedroid" ? 256 : 210} />;
    return <article className={`project-card ${project.id === "resume" ? "resume-card" : project.id === "paimland" ? "land-card" : project.id === "homedroid" ? "home-card private-card" : "hermad-card private-card"}`} key={project.id}>
      <div className={isPrivate ? "private-copy" : "card-copy"}>
        <span className={`status ${isPrivate ? "private" : "public"}`}>{isPrivate ? <LockIcon/> : <GlobeIcon/>}{isPrivate ? "Private" : "Public"}</span>
        <HeadingTag>{project.name}</HeadingTag><p>{project.description}</p>
        {!isPrivate && (project.id === "resume" ? <Link className="clay-button light-button card-action" href={project.href}>{project.action}<ExternalIcon/></Link> : <a className="clay-button light-button card-action" href={project.href} target="_blank" rel="noopener noreferrer">{project.action}<ExternalIcon/></a>)}
      </div>{artwork}
    </article>;
  })}</div><GitHubCard HeadingTag={HeadingTag}/></>;
}

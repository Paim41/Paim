import Link from "next/link";
import { publicProjects } from "@/dictionaries/projects";
import { ui } from "@/dictionaries/ui";

export function ProjectLibrary() {
  const copy = ui;
  return <main className="public-main">
    <header className="public-intro"><h1>{copy.library}</h1><p>{copy.libraryIntro}</p></header>
    {publicProjects.length ? <div className="project-grid">{publicProjects.map((project) => <article className="glass-panel project-card" key={project.slug}>
      <span className="project-mark" role="img" aria-label={copy.logoPending}>{project.name[0]}</span>
      <div className="project-card-copy"><span className="canvas-index">{project.kind === "live" ? copy.live : copy.concept}</span><h2>{project.name}</h2><p>{project.description}</p></div>
      <div className="project-card-actions"><Link className="view-toggle" href={`/projects/${project.slug}`}>{copy.openDetails} <span aria-hidden="true">↗</span></Link>{project.url ? <a className="project-launch" href={project.url}>{copy.launch} <span aria-hidden="true">↗</span></a> : <span className="project-unavailable">{copy.unavailable}</span>}</div>
    </article>)}</div> : <p className="glass-panel project-empty">{copy.libraryEmpty}</p>}
  </main>;
}

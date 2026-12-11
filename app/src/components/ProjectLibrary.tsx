import Link from "next/link";
import { publicProjects } from "@/dictionaries/projects";
import { ui, type Language } from "@/dictionaries/ui";

export function ProjectLibrary({ language }: { language: Language }) {
  const copy = ui[language];
  return <main className="public-main">
    <header className="public-intro"><span className="preview-label">PAIM OS / 04</span><h1>{copy.library}</h1><p>{copy.libraryIntro}</p></header>
    {publicProjects.length ? <div className="project-grid">{publicProjects.map((project, index) => <article className="glass-panel project-card" key={project.slug}>
      <div className="project-card-top"><span className="canvas-index">0{index + 1} / {project.kind === "live" ? copy.live : copy.concept}</span><span className="project-mark" role="img" aria-label={copy.logoPending}>{project.name[0]}</span></div>
      <h2>{project.name}</h2><p>{project.text[language].description}</p>
      <div className="project-card-actions"><Link className="view-toggle" href={`/projects/${project.slug}`}>{copy.openDetails} <span aria-hidden="true">↗</span></Link>{project.url ? <a className="project-launch" href={project.url}>{copy.launch} <span aria-hidden="true">↗</span></a> : <span className="project-unavailable">{copy.unavailable}</span>}</div>
    </article>)}</div> : <p className="glass-panel project-empty">{copy.libraryEmpty}</p>}
  </main>;
}

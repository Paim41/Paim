import Image from "next/image";
import Link from "next/link";
import { ui, type Language } from "@/dictionaries/ui";

export function AboutWorkspace({ language }: { language: Language }) {
  const copy = ui[language];
  return <main className="public-main about-main">
    <header className="public-intro"><span className="preview-label">PAIM OS / 04</span><h1>{copy.about}</h1><p>{copy.aboutIntro}</p></header>
    <section className="glass-panel about-feature" aria-labelledby="about-identity"><div><span className="canvas-index">01 / PAIM OS</span><h2 id="about-identity">{copy.hub}</h2><p>{copy.aboutEcosystem}</p><Link className="portfolio-link" href="/library">{copy.library}<span aria-hidden="true">↗</span></Link></div><Image src="/brand/hermad-mascot-3d.webp" width={240} height={240} alt="Hermad mascot" /></section>
    <section className="glass-panel about-credits" aria-labelledby="about-technology"><span className="canvas-index">02 / {copy.aboutVersion}</span><h2 id="about-technology">{copy.aboutVersion}</h2><p>{copy.aboutTechnology}</p></section>
  </main>;
}

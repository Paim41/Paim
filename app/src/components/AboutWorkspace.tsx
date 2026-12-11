import Image from "next/image";
import Link from "next/link";
import { ui } from "@/dictionaries/ui";

export function AboutWorkspace() {
  const copy = ui;
  return <main className="public-main about-main">
    <header className="public-intro"><h1>{copy.about}</h1><p>{copy.aboutIntro}</p></header>
    <section className="glass-panel about-feature" aria-labelledby="about-identity"><div><h2 id="about-identity">{copy.hub}</h2><p>{copy.aboutEcosystem}</p><Link className="portfolio-link" href="/library">{copy.library}<span aria-hidden="true">↗</span></Link></div><Image src="/brand/hermad-mascot-3d.webp" width={240} height={240} alt="Hermad mascot" /></section>
    <section className="glass-panel about-credits" aria-labelledby="about-technology"><h2 id="about-technology">{copy.aboutVersion}</h2><p>{copy.aboutTechnology}</p></section>
  </main>;
}

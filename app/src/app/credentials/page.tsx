import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CredentialGallery } from "@/components/credentials/CredentialGallery";
import { statistics } from "@/lib/credentials/catalog";
import { readCatalog } from "@/lib/credentials/source";

export const metadata: Metadata = { title: "Credentials | PAIM", description: "Explore PAIM certificates, badges, and learning milestones." };

export default function CredentialsPage() {
  const { credentials, error } = readCatalog();
  const stats = statistics(credentials);
  const cards = [
    { label: "Total Credentials", value: String(stats.total), art: "/credentials/art/credentials-total-clay.webp", tone: "blue" },
    { label: "Platforms", value: String(stats.platforms), art: "/credentials/art/credentials-platforms-clay.webp", tone: "lilac" },
    { label: "Latest Added", value: stats.latestAdded ? new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${stats.latestAdded}T00:00:00Z`)) : "—", art: "/credentials/art/credentials-latest-added-clay.webp", tone: "pearl" },
  ];
  return <div className="site-shell credentials-page"><SiteHeader/><main className="interior-main"><header className="interior-intro"><h1>Credentials</h1><p>Explore my certificates, badges, and learning milestones.</p></header>{error ? <section className="credentials-empty" role="alert"><h2>Credentials are temporarily unavailable.</h2><p>Please check back later.</p></section> : <><section className="credential-stats" aria-label="Published credential statistics">{cards.map((card) => <article className={`credential-stat credential-stat-${card.tone}`} key={card.label}><div><h2>{card.label}</h2><p>{card.value}</p></div><Image src={card.art} alt="" width={320} height={320}/></article>)}</section><CredentialGallery credentials={credentials}/></>}</main><SiteFooter/></div>;
}

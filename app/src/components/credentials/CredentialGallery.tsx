"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Credential } from "@/lib/credentials/catalog";
import { filterCredentials, illustrationFor } from "@/lib/credentials/catalog";

type SortKey = "added" | "newest" | "oldest" | "title";

function dateLabel(value: string | null) {
  return value ? new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`)) : null;
}

export function CredentialGallery({ credentials }: { credentials: Credential[] }) {
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState("");
  const [kind, setKind] = useState("");
  const [year, setYear] = useState("");
  const [verification, setVerification] = useState("");
  const [sort, setSort] = useState<SortKey>("added");
  const platforms = useMemo(() => [...new Map(credentials.map((item) => item.platform?.trim()).filter((value): value is string => Boolean(value)).map((value) => [value.toLocaleLowerCase("en"), value])).values()].sort((a, b) => a.localeCompare(b)), [credentials]);
  const years = useMemo(() => [...new Set(credentials.map((item) => item.issuedOn?.slice(0, 4)).filter((value): value is string => Boolean(value)))].sort().reverse(), [credentials]);
  const kinds = useMemo(() => [...new Set(credentials.map((item) => item.credentialKind))], [credentials]);
  const verificationStates = useMemo(() => [...new Set(credentials.map((item) => item.credentialUrl ? "available" : "unavailable"))], [credentials]);
  const filtered = useMemo(() => filterCredentials(credentials, { query, platform, kind, year, verification, sort }), [credentials, query, platform, kind, year, verification, sort]);
  const hasFilters = Boolean(query || platform || kind || year || verification || sort !== "added");
  const reset = () => { setQuery(""); setPlatform(""); setKind(""); setYear(""); setVerification(""); setSort("added"); };

  return <section className="credentials-gallery-section" aria-label="Credential gallery">
    <div className="credential-toolbar">
      <div className="credential-search"><label htmlFor="credential-search">Search credentials</label><input id="credential-search" type="search" placeholder="Search credentials..." value={query} onChange={(event) => setQuery(event.target.value)} disabled={!credentials.length}/></div>
      <div className="credential-filters">
        <label>Platform<select value={platform} onChange={(event) => setPlatform(event.target.value)} disabled={!credentials.length}><option value="">All platforms</option>{platforms.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
        <label>Type<select value={kind} onChange={(event) => setKind(event.target.value)} disabled={!credentials.length}><option value="">All types</option>{kinds.includes("certificate") && <option value="certificate">Certificates</option>}{kinds.includes("badge") && <option value="badge">Badges</option>}</select></label>
        <label>Issue year<select value={year} onChange={(event) => setYear(event.target.value)} disabled={!credentials.length}><option value="">All years</option>{years.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
        <label>Verification link<select value={verification} onChange={(event) => setVerification(event.target.value)} disabled={!credentials.length}><option value="">Any</option>{verificationStates.includes("available") && <option value="available">Available</option>}{verificationStates.includes("unavailable") && <option value="unavailable">Unavailable</option>}</select></label>
        <label>Sort<select value={sort} onChange={(event) => setSort(event.target.value as SortKey)} disabled={!credentials.length}><option value="added">Recently added</option><option value="newest">Newest issued</option><option value="oldest">Oldest issued</option><option value="title">Title A–Z</option></select></label>
        {hasFilters && <button className="credential-reset" type="button" onClick={reset}>Reset filters</button>}
      </div>
    </div>
    {!credentials.length ? <div className="credentials-empty"><h2>No credentials published yet.</h2><p>Check back as new credentials are added.</p></div> :
      !filtered.length ? <div className="credentials-empty"><h2>No matching credentials found.</h2><p>Try adjusting your search or filters.</p><button className="credential-reset" type="button" onClick={reset}>Reset filters</button></div> :
      <><p className="credential-results" aria-live="polite">{filtered.length} {filtered.length === 1 ? "credential" : "credentials"}</p><div className="credential-grid">{filtered.map((item) => <article key={item.id} className={`credential-card ${item.credentialKind === "badge" ? "credential-card-badge" : ""}`}>
        <div className="credential-card-copy"><span className="credential-type">{item.credentialKind === "badge" ? "Digital badge" : item.credentialSubtype ? "Professional certificate" : "Certificate"}</span><h2>{item.title}</h2><p className="credential-issuer">{item.issuer}{item.platform && item.platform !== item.issuer ? <span> · {item.platform}</span> : null}</p>{item.issuedOn && <p className="credential-issued">Issued {dateLabel(item.issuedOn)}</p>}{item.category && <p className="credential-category">{item.category}</p>}<Link className="light-button credential-view" href={`/credentials/${item.id}`}>View credential</Link></div>
        <Image className="credential-card-art" src={illustrationFor(item)} alt="" width={item.credentialKind === "badge" ? 400 : 480} height={item.credentialKind === "badge" ? 400 : 360} loading="lazy"/>
      </article>)}</div></>}
  </section>;
}

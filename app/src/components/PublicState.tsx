"use client";

import Image from "next/image";
import Link from "next/link";

export function PublicState({ kind, retry }: { kind: "error" | "not-found"; retry?: () => void }) {
  return <main className="state-main">
    <section className="state-panel">
      {kind === "not-found" ?
        <Image className="state-mascot" src="/identity/mascot/confused.webp" alt="" width={112} height={112} unoptimized/> :
        <span className="state-brand">Paim</span>}
      <h1>{kind === "error" ? "Something went wrong" : "Page not found"}</h1>
      <p>{kind === "error" ? "Please try again." : "This page is not available."}</p>
      {kind === "error" && retry && <button className="clay-button primary-button" type="button" onClick={retry}>Try again</button>}
      {kind === "not-found" && <Link className="clay-button primary-button" href="/">Back to Paim</Link>}
    </section>
  </main>;
}

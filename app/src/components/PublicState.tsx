"use client";
import Link from "next/link";
export function PublicState({ kind, retry }: { kind: "loading" | "error" | "not-found"; retry?: () => void }) {
  return <main className="state-main"><section className="state-panel" role={kind === "loading" ? "status" : undefined}><span className="state-brand">PAIM</span><h1>{kind === "loading" ? "Loading" : kind === "error" ? "Something went wrong" : "Page not found"}</h1>{kind !== "loading" && <p>{kind === "error" ? "Please try again." : "This page is not available."}</p>}{kind === "error" && retry ? <button className="clay-button primary-button" type="button" onClick={retry}>Try again</button> : kind === "not-found" ? <Link className="clay-button primary-button" href="/">Back to PAIM</Link> : null}</section></main>;
}

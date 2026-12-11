"use client";

import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { ui } from "@/dictionaries/ui";

export function PublicState({ kind, retry }: { kind: "loading" | "error" | "not-found"; retry?: () => void }) {
  const copy = ui;
  return <main className="state-main"><BrandLogo /><section className="glass-panel state-panel" role={kind === "loading" ? "status" : undefined}>
    <span className="canvas-index">PAIM OS</span>
    <h1>{kind === "loading" ? copy.loadingStatus : kind === "error" ? copy.errorTitle : copy.pageNotFound}</h1>
    {kind !== "loading" && <p>{kind === "error" ? copy.errorText : copy.pageNotFoundText}</p>}
    {kind === "error" && retry ? <button className="portfolio-link" type="button" onClick={retry}>{copy.retry}</button> : kind === "not-found" ? <Link className="portfolio-link" href="/">{copy.backToUniverse}</Link> : null}
  </section></main>;
}

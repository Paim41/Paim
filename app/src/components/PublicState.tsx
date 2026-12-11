"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { ui, type Language } from "@/dictionaries/ui";

export function PublicState({ kind, retry }: { kind: "loading" | "error" | "not-found"; retry?: () => void }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => { queueMicrotask(() => { try { const next = localStorage.getItem("paim-os-language") === "ms" ? "ms" : "en"; setLanguage(next); document.documentElement.lang = next; } catch { /* English fallback. */ } }); }, []);
  const copy = ui[language];
  return <main className="state-main"><BrandLogo /><section className="glass-panel state-panel" role={kind === "loading" ? "status" : undefined}>
    <span className="canvas-index">PAIM OS</span>
    <h1>{kind === "loading" ? copy.loadingStatus : kind === "error" ? copy.errorTitle : copy.pageNotFound}</h1>
    {kind !== "loading" && <p>{kind === "error" ? copy.errorText : copy.pageNotFoundText}</p>}
    {kind === "error" && retry ? <button className="portfolio-link" type="button" onClick={retry}>{copy.retry}</button> : kind === "not-found" ? <Link className="portfolio-link" href="/">{copy.backToUniverse}</Link> : null}
  </section></main>;
}

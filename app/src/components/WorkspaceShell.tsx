"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BootScreen } from "./BootScreen";
import { BrandLogo } from "./BrandLogo";
import { GlassPanel } from "./GlassPanel";
import { SpatialBackground } from "./SpatialBackground";
import { ui, type Appearance, type Language } from "@/dictionaries/ui";
import { publicProjects } from "@/dictionaries/projects";

const languageKey = "paim-os-language";
const appearanceKey = "paim-os-appearance";
const bootKey = "paim-os-boot-seen";
const appearances: Appearance[] = ["full", "balanced", "eco"];
let pendingFocusSlug: string | null = null;

function readPreference(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Visual preferences still work for this page when storage is unavailable.
  }
}

export function WorkspaceShell() {
  const router = useRouter();
  const pathname = usePathname();
  const selected = publicProjects.find((project) => pathname === `/projects/${project.slug}`);
  const [listView, setListView] = useState(false);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeRef = useRef<HTMLButtonElement>(null);
  const [language, setLanguage] = useState<Language>("en");
  const [appearance, setAppearance] = useState<Appearance>("balanced");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [bootPhase, setBootPhase] = useState<"idle" | "visible" | "exiting">("idle");
  const [bootInitialized, setBootInitialized] = useState(false);
  const exitTimer = useRef<number | undefined>(undefined);
  const finishTimer = useRef<number | undefined>(undefined);
  const bootVisible = bootPhase !== "idle";
  const copy = ui[language];

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const savedLanguage = readPreference(languageKey);
      const savedAppearance = readPreference(appearanceKey);
      const nextLanguage: Language = savedLanguage === "ms" ? "ms" : "en";
      const nextAppearance: Appearance = appearances.includes(savedAppearance as Appearance)
        ? (savedAppearance as Appearance)
        : "balanced";

      setLanguage(nextLanguage);
      setAppearance(nextAppearance);
      setBootInitialized(true);

      let seen = false;
      try {
        seen = sessionStorage.getItem(bootKey) === "1";
        if (!seen) sessionStorage.setItem(bootKey, "1");
      } catch {
        // A blocked session store may allow the introduction to replay on refresh.
      }

      if (!seen && nextAppearance !== "eco" && !matchMedia("(prefers-reduced-motion: reduce)").matches && location.pathname === "/") {
        setBootPhase("visible");
        exitTimer.current = window.setTimeout(() => setBootPhase("exiting"), nextAppearance === "full" ? 1050 : 750);
        finishTimer.current = window.setTimeout(() => setBootPhase("idle"), nextAppearance === "full" ? 1290 : 990);
      }
    });
    return () => {
      cancelled = true;
      window.clearTimeout(exitTimer.current);
      window.clearTimeout(finishTimer.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.appearance = appearance;
  }, [language, appearance]);

  useEffect(() => {
    if (bootInitialized && bootPhase === "idle") document.documentElement.dataset.boot = "done";
  }, [bootInitialized, bootPhase]);

  useEffect(() => {
    if (!settingsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSettingsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [settingsOpen]);

  useEffect(() => {
    if (selected) {
      pendingFocusSlug = selected.slug;
      window.setTimeout(() => closeRef.current?.focus(), 0);
    } else if (pendingFocusSlug) {
      const slug = pendingFocusSlug;
      pendingFocusSlug = null;
      window.setTimeout(() => nodeRefs.current[slug]?.focus(), 50);
    }
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !settingsOpen) router.push("/");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, settingsOpen, router]);

  function chooseLanguage(next: Language) {
    setLanguage(next);
    savePreference(languageKey, next);
  }

  function chooseAppearance(next: Appearance) {
    setAppearance(next);
    savePreference(appearanceKey, next);
  }

  return (
    <>
      <SpatialBackground />
      <div className="workspace-shell" aria-hidden={bootVisible} inert={bootVisible}>
        <header className="site-header">
          <BrandLogo />
          <div className="header-controls">
            <div className="language-switch" role="group" aria-label={copy.language}>
              <button type="button" lang="en" aria-pressed={language === "en"} onClick={() => chooseLanguage("en")}>EN</button>
              <button type="button" lang="ms" aria-pressed={language === "ms"} onClick={() => chooseLanguage("ms")}>MS</button>
            </div>
            <button
              type="button"
              className="settings-toggle"
              aria-expanded={settingsOpen}
              aria-controls="appearance-settings"
              onClick={() => setSettingsOpen((open) => !open)}
            >
              {copy.settings}
            </button>
          </div>
        </header>

        {settingsOpen && (
          <section className="settings-panel glass-panel" id="appearance-settings" aria-label={copy.settings}>
            <div className="settings-heading">
              <h2>{copy.appearance}</h2>
              <button type="button" className="settings-close" onClick={() => setSettingsOpen(false)} aria-label={copy.closeSettings}>×</button>
            </div>
            <p className="settings-intro">{copy.presetHint}</p>
            <div className="preset-list" role="group" aria-label={copy.animation}>
              {appearances.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="preset-button"
                  aria-pressed={appearance === preset}
                  onClick={() => chooseAppearance(preset)}
                >
                  <span className="preset-name">{copy[preset]}</span>
                  <span className="preset-hint">{copy[`${preset}Hint`]}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <main className="orbital-main">
          <div className="orbital-intro">
            <span className="preview-label">PAIM OS / 03</span>
            <h1>{copy.welcome}</h1>
            <p>{copy.introduction}</p>
          </div>
          <GlassPanel className="orbit-panel">
            <div className="orbit-heading">
              <div><span className="canvas-index">01 / {copy.orbitLabel}</span><h2>{copy.orbitLabel}</h2><p>{copy.orbitHint}</p></div>
              <button className="view-toggle" type="button" aria-pressed={listView} onClick={() => setListView((current) => !current)}>{listView ? copy.orbitView : copy.listView}</button>
            </div>
            <div className={`orbit-stage${listView ? " is-list" : ""}`}>
              <svg className="orbit-lines" viewBox="0 0 100 100" aria-hidden="true" preserveAspectRatio="none">
                <circle cx="50" cy="50" r="31"/><circle cx="50" cy="50" r="44"/>
                {publicProjects.map((project, index) => {
                  const angle = Math.PI + index * Math.PI * 2 / publicProjects.length;
                  return <line key={project.slug} x1="50" y1="50" x2={50 + Math.cos(angle) * 31} y2={50 + Math.sin(angle) * 31}/>;
                })}
              </svg>
              <div className="orbit-hub"><Image src="/brand/hermad-app-icon.webp" width={64} height={58} alt=""/><strong>PAIM OS</strong><span>{copy.hub}</span></div>
              {publicProjects.map((project, index) => {
                const angle = Math.PI + index * Math.PI * 2 / publicProjects.length;
                const position = { left: `${50 + Math.cos(angle) * 31}%`, top: `${50 + Math.sin(angle) * 31}%` };
                return <button key={project.slug} ref={(element) => { nodeRefs.current[project.slug] = element; }} type="button" className="orbit-node" style={position} aria-pressed={selected?.slug === project.slug} aria-label={`${project.name}, ${project.kind === "live" ? copy.live : copy.concept}`} onClick={() => router.push(`/projects/${project.slug}`)}><span className="node-mark" aria-hidden="true">{project.name.slice(0, 1)}</span><span className="node-name">{project.name}</span><span className="node-status">{project.kind === "live" ? copy.live : copy.concept}</span></button>;
              })}
            </div>
          </GlassPanel>
          <aside className="orbit-sidebar">
            {selected ? <GlassPanel className="focus-panel"><div className="focus-top"><span className="canvas-index">02 / {copy.focusMode}</span><button ref={closeRef} type="button" className="settings-close" onClick={() => router.push("/")} aria-label={copy.closeFocus}>×</button></div><span className="focus-status">{selected.kind === "live" ? copy.live : copy.concept}</span><h2>{selected.name}</h2><p>{selected.slug === "paimland" ? copy.paimlandDescription : copy.metropolisDescription}</p>{selected.url ? <a className="portfolio-link" href={selected.url}>{copy.launch}<span aria-hidden="true">↗</span></a> : <p className="unavailable">{copy.unavailable}</p>}</GlassPanel> : <GlassPanel className="focus-placeholder"><span className="canvas-index">02 / {copy.focusMode}</span><p>{copy.orbitHint}</p></GlassPanel>}
            <GlassPanel className="about-panel"><div><span className="canvas-index">03 / {copy.about}</span><p>{copy.aboutText}</p></div><Image src="/brand/hermad-mascot-3d.webp" width={100} height={100} alt="Hermad mascot"/></GlassPanel>
          </aside>
        </main>
      </div>
      <BootScreen
        language={language}
        active={bootVisible}
        exiting={bootPhase === "exiting"}
        onSkip={() => {
          window.clearTimeout(exitTimer.current);
          window.clearTimeout(finishTimer.current);
          setBootPhase("exiting");
          finishTimer.current = window.setTimeout(() => setBootPhase("idle"), 220);
        }}
      />
    </>
  );
}

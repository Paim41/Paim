"use client";

import { useEffect, useRef, useState } from "react";
import { BootScreen } from "./BootScreen";
import { BrandLogo } from "./BrandLogo";
import { GlassPanel } from "./GlassPanel";
import { SpatialBackground } from "./SpatialBackground";
import { ui, type Appearance, type Language } from "@/dictionaries/ui";

const languageKey = "paim-os-language";
const appearanceKey = "paim-os-appearance";
const bootKey = "paim-os-boot-seen";
const appearances: Appearance[] = ["full", "balanced", "eco"];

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

        <main className="workspace-main">
          <div className="workspace-intro">
            <span className="preview-label">{copy.preview}</span>
            <h1>{copy.welcome}</h1>
            <p>{copy.introduction}</p>
          </div>

          <GlassPanel className="canvas-panel">
            <div className="canvas-lines" aria-hidden="true">
              <span /><span /><span />
            </div>
            <div className="canvas-content">
              <span className="canvas-index">PAIM OS</span>
              <div>
                <h2>{copy.canvas}</h2>
                <p>{copy.canvasNote}</p>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel className="portfolio-panel">
            <div>
              <h2>{copy.portfolio}</h2>
              <p>{copy.portfolioNote}</p>
            </div>
            <a className="portfolio-link" href="https://portfolio.paim.my">
              {copy.openPortfolio}
              <span aria-hidden="true">↗</span>
            </a>
          </GlassPanel>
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

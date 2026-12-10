"use client";

import { useEffect, useRef } from "react";
import { BrandLogo } from "./BrandLogo";
import { ui, type Language } from "@/dictionaries/ui";

export function BootScreen({ language, active, exiting, onSkip }: { language: Language; active: boolean; exiting: boolean; onSkip: () => void }) {
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (active) skipRef.current?.focus();
  }, [active]);

  const copy = ui[language];

  return (
    <div className={`boot-screen${exiting ? " is-exiting" : ""}`} role="dialog" aria-modal="true" aria-label={copy.bootLabel}>
      <div className="boot-ambient" aria-hidden="true" />
      <div className="boot-content">
        <span className="boot-rule" aria-hidden="true" />
        <BrandLogo className="boot-brand" />
        <p>{copy.bootLine}</p>
      </div>
      <button ref={skipRef} className="boot-skip" onClick={onSkip} type="button">
        {copy.skipAnimation}
      </button>
    </div>
  );
}

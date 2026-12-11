"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { publicProjects } from "@/dictionaries/projects";
import { ui, type Language } from "@/dictionaries/ui";

type Action = { key: string; label: string; hint: string; terms: string; href: string; external?: boolean };

export function CommandPalette({ language, onClose }: { language: Language; onClose: () => void }) {
  const router = useRouter();
  const copy = ui[language];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const actions: Action[] = [
    { key: "universe", label: copy.universe, hint: copy.orbitLabel, terms: `${ui.en.universe} ${ui.ms.universe} orbit navigation navigasi`, href: "/" },
    { key: "library", label: copy.library, hint: copy.libraryIntro, terms: `${ui.en.library} ${ui.ms.library} projects projek`, href: "/library" },
    { key: "about", label: copy.about, hint: copy.aboutVersion, terms: `${ui.en.about} ${ui.ms.about} information maklumat`, href: "/about" },
    ...publicProjects.map((project): Action => ({ key: project.slug, label: project.name, hint: project.kind === "live" ? copy.live : copy.concept, terms: `${project.name} ${project.text.en.keywords} ${project.text.ms.keywords} ${project.text.en.description} ${project.text.ms.description}`, href: `/projects/${project.slug}` })),
    ...publicProjects.filter((project) => project.url).map((project): Action => ({ key: `${project.slug}-launch`, label: `${copy.launch}: ${project.name}`, hint: project.url ?? "", terms: `${project.name} ${ui.en.launch} ${ui.ms.launch} portfolio website laman web`, href: project.url ?? "", external: true })),
  ];
  const filtered = actions.filter((action) => `${action.label} ${action.terms}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    inputRef.current?.focus();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  function activate(action: Action) {
    onClose();
    if (action.external) window.location.assign(action.href);
    else router.push(action.href);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Escape") {
      event.preventDefault(); onClose();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length) setActive((index) => (index + (event.key === "ArrowDown" ? 1 : -1) + filtered.length) % filtered.length);
    } else if (event.key === "Enter" && event.target === inputRef.current && filtered.length) {
      event.preventDefault(); activate(filtered[Math.min(active, filtered.length - 1)]);
    } else if (event.key === "Tab") {
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("input, button:not([disabled])"));
      const index = controls.indexOf(document.activeElement as HTMLElement);
      const next = event.shiftKey ? (index <= 0 ? controls.length - 1 : index - 1) : (index < 0 || index === controls.length - 1 ? 0 : index + 1);
      event.preventDefault(); controls[next]?.focus();
    }
  }

  return <dialog ref={dialogRef} className="command-dialog glass-panel" aria-labelledby="command-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onKeyDown={onKeyDown}>
    <div className="command-heading"><h2 id="command-title">{copy.commandPalette}</h2><button type="button" className="settings-close" onClick={onClose} aria-label={copy.closeSearch}>×</button></div>
    <label className="sr-only" htmlFor="command-query">{copy.searchHint}</label>
    <input ref={inputRef} id="command-query" className="command-input" type="search" value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} placeholder={copy.searchHint} aria-describedby="command-selection" />
    <p id="command-selection" className="sr-only" aria-live="polite">{filtered.length ? filtered[Math.min(active, filtered.length - 1)].label : copy.searchEmpty}</p>
    <div className="command-results">{filtered.length ? filtered.map((action, index) => <button key={action.key} type="button" className="command-result" aria-current={index === active ? "true" : undefined} onMouseEnter={() => setActive(index)} onClick={() => activate(action)}><span>{action.label}</span><small>{action.hint}</small></button>) : <p className="command-empty">{copy.searchEmpty}</p>}</div>
  </dialog>;
}

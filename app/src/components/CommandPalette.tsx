"use client";

import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { publicProjects } from "@/dictionaries/projects";
import { ui } from "@/dictionaries/ui";

type Action = { key: string; group: "Navigate" | "Projects" | "Open"; label: string; hint: string; terms: string; href: string; external?: boolean };

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const copy = ui;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const actions: Action[] = [
    { key: "universe", group: "Navigate", label: copy.universe, hint: copy.orbitLabel, terms: "orbit navigation home", href: "/" },
    { key: "library", group: "Navigate", label: copy.library, hint: copy.libraryIntro, terms: "projects browse collection", href: "/library" },
    { key: "about", group: "Navigate", label: copy.about, hint: copy.aboutVersion, terms: "information identity", href: "/about" },
    ...publicProjects.map((project): Action => ({ key: project.slug, group: "Projects", label: project.name, hint: project.kind === "live" ? copy.live : copy.concept, terms: `${project.name} ${project.keywords} ${project.description}`, href: `/projects/${project.slug}` })),
    ...publicProjects.filter((project) => project.url).map((project): Action => ({ key: `${project.slug}-launch`, group: "Open", label: `${copy.launch}: ${project.name}`, hint: project.url ?? "", terms: `${project.name} portfolio website launch`, href: project.url ?? "", external: true })),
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
    <div className="command-results">{filtered.length ? filtered.map((action, index) => <Fragment key={action.key}>{(index === 0 || filtered[index - 1].group !== action.group) && <span className="command-group-label">{action.group}</span>}<button type="button" className="command-result" aria-current={index === active ? "true" : undefined} onMouseEnter={() => setActive(index)} onClick={() => activate(action)}><span>{action.label}</span><small>{action.hint}</small></button></Fragment>) : <p className="command-empty">{copy.searchEmpty}</p>}</div>
  </dialog>;
}

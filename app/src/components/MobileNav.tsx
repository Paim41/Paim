"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const items = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/credentials", label: "Credentials" },
  { href: "/about", label: "About" },
];
const isActive = (pathname: string, href: string) => pathname === href || (href === "/credentials" && pathname.startsWith("/credentials/"));

export function HeaderNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); buttonRef.current?.focus(); } };
    const onPointerDown = (event: PointerEvent) => { if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => { document.removeEventListener("keydown", onKeyDown); document.removeEventListener("pointerdown", onPointerDown); };
  }, [open]);

  return <>
    <nav className="desktop-nav" aria-label="Main navigation">{items.map((item) => <Link key={item.href} href={item.href} className={isActive(pathname, item.href) ? "active" : undefined} aria-current={isActive(pathname, item.href) ? "page" : undefined}>{item.label}</Link>)}</nav>
    <div className="mobile-nav" ref={rootRef}>
      <button ref={buttonRef} type="button" className="mobile-nav-trigger" aria-expanded={open} aria-controls="mobile-nav-menu" aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen((value) => !value)}><span/><span/><span/></button>
      {open && <nav id="mobile-nav-menu" className="mobile-nav-panel" aria-label="Mobile navigation">{items.map((item) => <Link key={item.href} href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav>}
    </div>
  </>;
}

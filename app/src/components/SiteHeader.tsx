import Image from "next/image";
import Link from "next/link";
import { HeaderNav } from "./MobileNav";

export function SiteHeader() {
  return <header className="topbar">
    <Link className="brand" href="/" aria-label="Paim home"><Image src="/brand/paim-brand-logo.webp" alt="Paim" width={198} height={66} priority /></Link>
    <HeaderNav />
  </header>;
}

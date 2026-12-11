import Image from "next/image";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-wordmark ${className}`} aria-label="PAIM OS">
      <Image src="/brand/hermad-app-icon.webp" width={38} height={35} alt="" /> PAIM <span>OS</span>
    </span>
  );
}

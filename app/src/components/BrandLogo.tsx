export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-wordmark ${className}`} aria-label="PAIM OS">
      PAIM <span>OS</span>
    </span>
  );
}

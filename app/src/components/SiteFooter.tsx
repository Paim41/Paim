import Image from "next/image";
import { profile } from "@/data/profile";
import { ClayParade } from "./ClayParade";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return <footer className={`site-footer ${styles.footer}`}>
    <ClayParade/>
    <div className={styles.details}>
      <Image src="/brand/paim-brand-logo.webp" alt="Paim" width={108} height={36}/>
      <p className={styles.status}>{profile.status}</p>
      <p className={styles.tagline}>{profile.footerTagline}</p>
      <label className={styles.motion}>
        <input id="paim-motion-off" type="checkbox" aria-label="Pause decorative motion"/>
        <span className={styles.on} aria-hidden="true">Motion On</span>
        <span className={styles.off} aria-hidden="true">Motion Off</span>
      </label>
      <small>© {new Date().getFullYear()} Paim</small>
    </div>
  </footer>;
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import mascot from "@/components/mascot.module.css";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <main className={styles.main}>
      <section className={styles.card} aria-labelledby="not-found-heading">
        <div className={styles.mascot} aria-hidden="true">
          <Image className={mascot.float} src="/identity/mascot/confused.webp" alt=""
            width={144} height={144} loading="eager" unoptimized />
          <span className={mascot.shadow} />
        </div>
        <p className={styles.code}>404</p>
        <h1 id="not-found-heading" className={styles.heading}>Page not found.</h1>
        <p className={styles.description}>Looks like you’ve wandered a little too far.</p>
        <Link className={`clay-button primary-button ${styles.home}`} href="/">Back to Home</Link>
      </section>
    </main>
  );
}

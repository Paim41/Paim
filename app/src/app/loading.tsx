import Image from "next/image";
import styles from "@/components/mascot.module.css";

export default function Loading() {
  return <main className={styles.loader}>
    <section role="status">
      <Image className={styles.float} src="/identity/mascot/thinking.webp" width={512} height={512}
        alt="" unoptimized/>
      <span className={styles.shadow} aria-hidden="true"/>
      <span className={styles.dots} aria-hidden="true"><i/><i/><i/></span>
      <p>Getting things ready...</p>
    </section>
  </main>;
}

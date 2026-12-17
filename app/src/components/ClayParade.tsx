import Image from "next/image";
import styles from "./site-footer.module.css";

const objects = ["sparkle", "code-brackets", "coffee-mug", "saturn", "terminal", "chrome-heart", "game-controller", "rocket", "cloud"];

export function ClayParade() {
  return <div className={styles.parade} aria-hidden="true">
    <div className={styles.viewport}>
      <div className={styles.track}>
        {[0, 1, 2].map((sequence) => <div className={styles.sequence} key={sequence}>
          {objects.map((object) => <span key={object}>
            <Image src={`/identity/clay-parade/${object}.webp`} alt="" width={128} height={128} unoptimized/>
          </span>)}
        </div>)}
      </div>
    </div>
  </div>;
}

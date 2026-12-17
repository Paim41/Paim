import type { Metadata } from "next";
import Image from "next/image";
import { InteractiveMascot } from "@/components/InteractiveMascot";
import { profile } from "@/data/profile";
import styles from "./identity.module.css";

export const metadata: Metadata = { title: "About Paim", description: "Meet Paim, a developer and creative builder based in Malaysia." };

export default function AboutPage() {
  const { building } = profile;
  return <main className={`interior-main about-page ${styles.page}`}>
    <header className={`interior-intro ${styles.intro}`}>
      <p className={styles.eyebrow}>The person behind Paim</p>
      <h1>More than just code.</h1>
    </header>

    <section className={`${styles.hero} identity-reveal`} aria-labelledby="identity-title">
      <div className={styles.heroCopy}>
        <h2 id="identity-title">Hey, I’m {profile.name}.</h2>
        <p className={styles.name}>{profile.fullName}</p>
        <p>{profile.title}</p>
        <ul className={styles.identityMeta} aria-label="Profile">
          <li>{profile.location}</li><li>{profile.handle}</li>
        </ul>
        <nav className={styles.dock} aria-label="Social profiles and email">
          {profile.socials.map(({ name, icon, href }) =>
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
              <Image src={`/identity/icons/${icon}.svg`} alt="" className={icon === "buymeacoffee" ? styles.coffeeIcon : undefined} width={22} height={22} unoptimized/>
              <span aria-hidden="true">{name}</span>
            </a>
          )}
          <a href={`mailto:${profile.email}`} aria-label="Email Paim">
            <Image src="/identity/icons/mail.svg" alt="" width={22} height={22} unoptimized/>
            <span aria-hidden="true">Email</span>
          </a>
        </nav>
      </div>
      <InteractiveMascot/>
    </section>

    <div className={`${styles.bento} identity-reveal identity-reveal-delayed`}>
      <section className={`${styles.card} ${styles.bio}`}>
        <h2>Curiosity meets code.</h2>
        {profile.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>
      <section className={`${styles.card} ${styles.building}`}>
        <h2 className={styles.eyebrow}>Currently building</h2>
        <Image src="/brand/paim-brand-logo.webp" alt="Paim" width={244} height={81}/>
        <p>{building.description}</p>
      </section>
      <section className={`${styles.card} ${styles.interests}`}>
        <h2>Interests</h2>
        <ul className={styles.badges}>{profile.interests.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3>Currently learning</h3>
        <ul className={styles.badges}>{profile.learning.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className={`${styles.card} ${styles.technology}`}>
        <h2>Technologies I Work With</h2>
        <p>A collection of languages and technologies I’ve used across personal and academic projects.</p>
        <div className={styles.techGroups}>
          {profile.technologies.map(({ name, items }) => <div key={name}>
            <h3>{name}</h3>
            <ul className={styles.badges}>{items.map(([label, icon]) => <li key={label}>
              {icon && <Image src={`/identity/icons/${icon}.svg`} alt="" width={17} height={17} unoptimized/>}
              {label}
            </li>)}</ul>
          </div>)}
        </div>
      </section>
      <blockquote className={`${styles.card} ${styles.motto}`}>{profile.motto}</blockquote>
    </div>
  </main>;
}

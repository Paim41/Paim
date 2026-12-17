"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./mascot.module.css";

type Reaction = "wink" | "surprised" | "excited" | "annoyed";
type Expression = Reaction | "default" | "happy" | "sleepy";
const source = (expression: Expression) => `/identity/mascot/${expression}.webp`;

export function InteractiveMascot() {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [sleepy, setSleepy] = useState(false);
  const [reaction, setReaction] = useState<Reaction>();
  const [visible, setVisible] = useState<Expression>("default");
  const activations = useRef<number[]>([]);
  const reactionTimer = useRef<number | undefined>(undefined);
  const restartIdle = useRef<() => void>(() => {});
  const desired = reaction ?? (hovered || focused ? "happy" : sleepy ? "sleepy" : "default");

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const motionControl = document.querySelector<HTMLInputElement>("#paim-motion-off");
    let timer: number | undefined;
    function wake() {
      window.clearTimeout(timer);
      setSleepy(false);
      if (!document.hidden && !preference.matches && !motionControl?.checked) {
        timer = window.setTimeout(() => setSleepy(true), 50_000);
      }
    }
    restartIdle.current = wake;
    wake();
    preference.addEventListener("change", wake);
    motionControl?.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("pointerdown", wake, { passive: true });
    window.addEventListener("keydown", wake);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(reactionTimer.current);
      restartIdle.current = () => {};
      preference.removeEventListener("change", wake);
      motionControl?.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, []);

  useEffect(() => {
    // Keep the previous expression visible until the replacement decodes.
    let current = true;
    const image = new window.Image();
    image.src = source(desired);
    image.decode().then(
      () => { if (current) setVisible(desired); },
      () => { if (current) setVisible("default"); },
    );
    return () => { current = false; };
  }, [desired]);

  function react() {
    const now = performance.now();
    activations.current = [...activations.current.filter((time) => now - time <= 2000), now];
    const count = activations.current.length;
    const next = count >= 7 ? "annoyed" : count >= 5 ? "excited" : count >= 3 ? "surprised" : "wink";
    if (count >= 7) activations.current = [];
    window.clearTimeout(reactionTimer.current);
    setReaction(next);
    reactionTimer.current = window.setTimeout(() => setReaction(undefined), 950);
    restartIdle.current();
  }

  return <button className={styles.mascot} type="button" aria-label="Make the Paim mascot react"
    onPointerEnter={(event) => {
      if (event.pointerType !== "touch" && matchMedia("(any-hover: hover)").matches) {
        setHovered(true);
        restartIdle.current();
      }
    }}
    onPointerLeave={() => { setHovered(false); restartIdle.current(); }}
    onFocus={(event) => { setFocused(event.currentTarget.matches(":focus-visible")); restartIdle.current(); }}
    onBlur={() => { setFocused(false); restartIdle.current(); }}
    onClick={react}>
    <span className={styles.float}>
      <Image key={visible} className={styles.expression} src={source(visible)}
        width={512} height={512} alt="" loading="eager" unoptimized/>
    </span>
    <span className={styles.shadow} aria-hidden="true"/>
  </button>;
}

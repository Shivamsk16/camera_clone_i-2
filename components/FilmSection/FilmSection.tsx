"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./FilmSection.module.scss";

const FILM = "/camera.webp";

export function FilmSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const el = sectionRef.current;
      const rect = el.getBoundingClientRect();
      const p = Math.max(
        0,
        Math.min(1, -rect.top / (el.offsetHeight - window.innerHeight))
      );
      setProgress(p);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute styles based on progress
  // progress 0 -> 0.4: Full screen
  // progress 0.4 -> 0.8: Shrinking
  // progress 0.8 -> 1: Fully shrunk to polaroid
  
  let scale = 1;
  let padding = 0;
  let textOpacity = 1;
  let borderRadius = 0;
  let yOffset = 0;

  if (progress > 0.2) {
    const shrinkProgress = Math.min(1, (progress - 0.2) / 0.6);
    // scale from 1 down to ~0.4 depending on screen width, we can use CSS variables
    // padding from 0 to something
    textOpacity = 1 - Math.min(1, shrinkProgress * 2);
  }

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.sticky}>
        <div 
          className={styles.frame}
          style={{
            '--progress': progress,
            '--text-opacity': textOpacity,
          } as any}
        >
          <img src={FILM} alt="Polaroid Film" />
        </div>

        <div className={styles.textOverlay} style={{ opacity: textOpacity }}>
          <p>
            The I-2 shoots with next-level clarity and detail on Polaroid's iconic square frame film, meaning you can do things with Polaroid's unique film chemistry that you've never done before.
          </p>
        </div>
      </div>
    </section>
  );
}

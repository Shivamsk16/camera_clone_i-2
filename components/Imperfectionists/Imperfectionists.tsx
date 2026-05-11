"use client";

import { Caveat, Permanent_Marker, Reenie_Beanie } from "next/font/google";
import styles from "./Imperfectionists.module.scss";

const caveat = Caveat({ subsets: ["latin"], weight: "400" });
const marker = Permanent_Marker({ subsets: ["latin"], weight: "400" });
const reenie = Reenie_Beanie({ subsets: ["latin"], weight: "400" });

const artists = [
  {
    name: "Coco Capitán",
    signature: "COCO CAPITÁN",
    signatureClass: reenie.className,
    blurb: "A breaker of forms, Coco Capitán's craft is moored in chaos and unexpected beauty.",
    colorClass: styles.colorBlue,
    photo: "/coco-capitan-selection-05.webp",
    href: "#",
    gender: "her"
  },
  {
    name: "Kotori",
    signature: "KOTORI",
    signatureClass: caveat.className,
    blurb: "A thoughtful photographer, Kotori's craft is rooted in his ability to see and capture the poetry and beauty found in the everyday.",
    colorClass: styles.colorRed,
    photo: "/kotori-selection-02.webp",
    href: "#",
    gender: "his"
  },
  {
    name: "Max Siedentopf",
    signature: "max siedentopf",
    signatureClass: marker.className,
    blurb: "A creative polymath, Max Siedentopf's approach to craft celebrates the accidental, the unconventional, and the imperfect.",
    colorClass: styles.colorYellow,
    photo: "/max-siedentopf-selection-02 (1).webp",
    href: "#",
    gender: "his"
  },
];

export function Imperfectionists() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Meet I-2 photographers</p>
          <h2 className={styles.title}>The Imperfectionists</h2>
        </div>

        <div className={styles.list}>
          {artists.map((a, i) => (
            <div key={a.name} className={styles.row}>
              <div className={styles.leftCol}>
                <div className={styles.frame}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.photo} alt={a.name} />
                </div>
              </div>

              <div className={styles.rightCol}>
                <div className={styles.textBlock}>
                  <p className={`${styles.inFocus} ${a.colorClass}`}>In Focus</p>
                  <h3 className={`${styles.signature} ${a.signatureClass}`}>{a.signature}</h3>
                  <p className={styles.blurb}>{a.blurb}</p>
                  <a className={styles.link} href={a.href}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    See {a.gender} I-2 story
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./TrustSection.module.css";

gsap.registerPlugin(ScrollTrigger);

const audiences = [
  "CANDIDATES",
  "RECRUITERS",
  "HIRING TEAMS",
  "STAFFING ORGANIZATIONS"
];

export default function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !listRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(listRef.current!.children, {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.trustSection}>
      <div className="container">
        <div className={styles.label}>BUILT FOR:</div>
        <div ref={listRef} className={styles.audienceList}>
          {audiences.map((audience, i) => (
            <div key={i} className={styles.audienceItem}>
              {audience}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

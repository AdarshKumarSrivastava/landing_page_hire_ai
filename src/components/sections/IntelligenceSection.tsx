"use client";

import { useRef, useMemo } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./IntelligenceSection.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

export default function IntelligenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  
  // Create a 12x8 grid of dots (96 total)
  const dots = useMemo(() => Array.from({ length: 96 }), []);
  
  // Define a path through the noise (indices of dots)
  const signalPath = [14, 27, 40, 53, 65, 76, 88];

  useGSAP(() => {
    if (!sectionRef.current || !gridRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "center center",
          scrub: 1,
        },
      });

      // Light up the signal path
      signalPath.forEach((index, i) => {
        const dot = gridRef.current?.children[index];
        if (dot) {
          tl.to(dot, {
            backgroundColor: "var(--hf-signal)",
            scale: 1.5,
            boxShadow: "0 0 10px rgba(242, 140, 125, 0.5)",
            duration: 0.5,
          }, i * 0.2);
        }
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      signalPath.forEach((index) => {
        const dot = gridRef.current?.children[index];
        if (dot) {
          gsap.set(dot, {
            backgroundColor: "var(--hf-signal)",
            scale: 1.4,
            boxShadow: "0 0 10px rgba(242, 140, 125, 0.5)",
          });
        }
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={clsx("theme-dark", styles.intelligenceSection)}>
      <div className={clsx("container", styles.container)}>
        
        <div className={styles.textContent}>
          <h2 className={clsx(styles.headline, "font-editorial")}>
            <span>INTELLIGENCE</span>
            <span>SHOULD FEEL</span>
            <span>INVISIBLE.</span>
          </h2>
          <p className={styles.subheadline}>
            HireFlow uses intelligence to reduce noise and surface what matters, while keeping people at the center of every decision.
          </p>
        </div>

        <div className={styles.visualArea}>
          <div ref={gridRef} className={styles.grid}>
            {dots.map((_, i) => (
              <div key={i} className={styles.node} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

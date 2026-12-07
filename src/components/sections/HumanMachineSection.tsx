"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HumanMachineSection.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

export default function HumanMachineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !leftRef.current || !rightRef.current || !centerRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      tl.from(leftRef.current, {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      }, 0);

      tl.from(rightRef.current, {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      }, 0);

      tl.from(centerRef.current, {
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.5)",
      }, 0.5);
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.humanMachineSection} id="system">
      <div className="container">
        
        <h2 className={clsx(styles.headline, "font-editorial")}>
          <span>TECHNOLOGY DOES THE HEAVY LIFTING.</span>
          <span>PEOPLE MAKE THE DECISIONS.</span>
        </h2>

        <div className={styles.splitArea}>
          
          <div ref={leftRef} className={clsx(styles.side, styles.humanSide)}>
            <div className={styles.sideLabel}>Human Judgment</div>
            <div className={styles.sideDesc}>
              Nuance, culture, potential, and the final connection.
            </div>
          </div>

          <div ref={centerRef} className={styles.centerLogo}>
            <span className={styles.signalDot} />
            HireFlow
          </div>

          <div ref={rightRef} className={clsx(styles.side, styles.machineSide)}>
            <div className={styles.sideLabel}>Machine Assistance</div>
            <div className={styles.sideDesc}>
              Parsing, matching, noise reduction, and context building.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

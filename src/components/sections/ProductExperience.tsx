"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProductExperience.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

const states = [
  "01 DISCOVER",
  "02 SHORTLIST",
  "03 ENGAGE",
  "04 INTERVIEW",
  "05 DECISION"
];

export default function ProductExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const statesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeLabel, setActiveLabel] = useState(states[0]);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const totalStates = states.length;
    
    // Set initial opacities
    statesRef.current.forEach((el, i) => {
      if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0 });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          // Calculate which state we are in based on scroll progress
          const index = Math.min(
            Math.floor(self.progress * totalStates),
            totalStates - 1
          );
          setActiveLabel(states[index]);
        }
      }
    });

    // Crossfade sequence
    for (let i = 0; i < totalStates - 1; i++) {
      tl.to(statesRef.current[i], { opacity: 0, duration: 1 }, i * 2)
        .to(statesRef.current[i + 1], { opacity: 1, duration: 1 }, i * 2);
    }

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.productSection}>
      <div className={styles.stickyContainer}>
        
        <div className={styles.header}>
          <div className={styles.stateLabel}>{activeLabel}</div>
        </div>

        <div className={styles.browserMockup}>
          <div className={styles.browserHeader}>
            <div className={styles.dot} />
            <div className={styles.dot} />
            <div className={styles.dot} />
          </div>
          
          <div className={styles.browserBody}>
            {states.map((_, i) => (
              <div 
                key={i} 
                className={styles.uiState}
                ref={(el) => { statesRef.current[i] = el; }}
              >
                {/* Abstract UI representation that changes per state */}
                <div className={styles.skeletonHeader} style={{ width: `${40 + i * 10}%` }} />
                
                {Array.from({ length: 5 }).map((_, j) => (
                  <div 
                    key={j} 
                    className={clsx(styles.skeletonRow, {
                      [styles.accent]: (i === 1 && j === 2) || (i === 2 && j === 1) || (i === 3 && j === 0) || (i === 4 && j === 0)
                    })}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

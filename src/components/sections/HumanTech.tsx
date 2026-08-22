"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HumanTech.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function HumanTech() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !statementRef.current) return;

    // Split text into words for staggered opacity reveal
    const words = statementRef.current.querySelectorAll("span");
    gsap.fromTo(
      words,
      { opacity: 0.15 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 40%",
          scrub: 1,
        },
      }
    );
  }, []);

  const text = "Technology handles the complexity. People make the decision.";
  const words = text.split(" ");

  return (
    <section ref={sectionRef} className={styles.section}>
      <h2 ref={statementRef} className={styles.statement}>
        {words.map((word, i) => (
          <span key={i} style={{ display: "inline-block", marginRight: "0.3em" }}>
            {word}
          </span>
        ))}
      </h2>
    </section>
  );
}

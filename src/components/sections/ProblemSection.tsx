"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProblemSection.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

const candidateFragments = [
  "React", "Product", "AI", "8 years", "Leadership", "Remote", "Senior"
];
const opportunityFragments = [
  "Principal Engineer", "AI Platform", "Scale", "Direct Report", "Equity"
];

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const fragmentsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !textRef.current || !fragmentsRef.current) return;

    const fragments = gsap.utils.toArray<HTMLElement>(fragmentsRef.current.children);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // We want the text to appear as we scroll into the section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "center center",
          scrub: 0.5,
        },
      });

      // Animate text reveal
      tl.to(textRef.current!.children, {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        ease: "power2.out",
        duration: 1,
      });

      // Initially fade them in
      gsap.to(fragments, {
        opacity: 1,
        stagger: 0.05,
        duration: 1,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Convergence parallax effect
      gsap.to(fragments, {
        x: () => (Math.random() - 0.5) * -100, // Move slightly towards center
        y: () => (Math.random() - 0.5) * -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(textRef.current!.children, { opacity: 1, y: 0 });
      gsap.set(fragments, { opacity: 0.7 });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.problemSection}>
      
      {/* Floating Fragments */}
      <div ref={fragmentsRef} className={styles.fragmentsContainer}>
        {candidateFragments.map((text, i) => (
          <div key={`c-${i}`} className={clsx(styles.fragment, styles[`frag${i + 1}`])}>
            {text}
          </div>
        ))}
        {opportunityFragments.map((text, i) => (
          <div key={`o-${i}`} className={clsx(styles.fragment, styles[`frag${i + candidateFragments.length + 1}`])}>
            {text}
          </div>
        ))}
      </div>

      <div className={clsx("container", styles.centerContent)}>
        <div ref={textRef}>
          <h2 className={clsx(styles.headline, "font-editorial")}>
            <span>RECRUITMENT IS FULL</span>
            <span>OF SIGNAL.</span>
            <span className={styles.signalAccent}>TOO MUCH NOISE.</span>
          </h2>
          <p className={styles.subheadline}>
            Thousands of profiles. Hundreds of opportunities. Countless conversations. But finding the right connection still takes context.
          </p>
        </div>
      </div>
    </section>
  );
}

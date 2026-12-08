"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./CandidateSection.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

const signals = [
  { id: "s1", label: "EXPERIENCE", class: styles.s1, x: 20, y: 10 },
  { id: "s2", label: "SKILLS", class: styles.s2, x: 85, y: 20 },
  { id: "s3", label: "ASPIRATION", class: styles.s3, x: 5, y: 50 },
  { id: "s4", label: "TRAJECTORY", class: styles.s4, x: 95, y: 50 },
  { id: "s5", label: "LOCATION", class: styles.s5, x: 25, y: 80 },
  { id: "s6", label: "AVAILABILITY", class: styles.s6, x: 75, y: 85 },
];

export default function CandidateSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !visualRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Animate the nodes floating slightly
      const nodes = gsap.utils.toArray<HTMLElement>(`.${styles.signalNode}`);

      nodes.forEach((node, i) => {
        gsap.to(node, {
          y: "random(-15, 15)",
          x: "random(-15, 15)",
          duration: "random(2, 4)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.2,
        });
      });

      // Animate the entire visual appearing on scroll
      gsap.from(visualRef.current, {
        opacity: 0,
        y: 50,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={clsx("py-section", styles.candidateSection)} id="candidates">
      <div className={clsx("container", styles.grid)}>
        
        {/* Left: Text & Flow */}
        <div className={styles.textContent}>
          <h2 className={clsx(styles.headline, "font-editorial")}>
            <span>YOUR NEXT MOVE</span>
            <span>STARTS WITH CONTEXT.</span>
          </h2>
          <p className={styles.subheadline}>
            HireFlow looks beyond keywords to understand experience, direction, skills and ambition.
          </p>

          <div className={styles.contextFlow}>
            <div className={styles.flowItem}>
              <div className={styles.flowLabel}>Candidate</div>
              <div className={styles.flowValue}>Senior Product Engineer • 8+ years</div>
            </div>
            <div className={styles.flowItem}>
              <div className={styles.flowLabel}>Context</div>
              <div className={styles.flowValue}>Product leadership, AI systems, Remote</div>
            </div>
            <div className={styles.flowItem}>
              <div className={styles.flowLabel}>Opportunity</div>
              <div className={styles.flowValue}>Principal Frontend Engineer • AI Platform</div>
            </div>
          </div>
        </div>

        {/* Right: Visualization */}
        <div ref={visualRef} className={styles.visualArea}>
          
          {/* SVG Lines connecting nodes to center (50%, 50%) */}
          <svg className={styles.svgLines} preserveAspectRatio="none">
            {signals.map((sig) => (
              <line 
                key={`line-${sig.id}`}
                x1="50%" y1="50%" 
                x2={`${sig.x}%`} y2={`${sig.y}%`} 
              />
            ))}
          </svg>

          {/* Central Profile */}
          <div className={styles.profileCenter}>
            <div className={styles.profileName}>Alex Rivera</div>
            <div className={styles.profileTitle}>Senior Product Engineer</div>
          </div>

          {/* Orbiting Signals */}
          <div className={styles.signalOrbit}>
            {signals.map((sig) => (
              <div key={sig.id} className={clsx(styles.signalNode, sig.class)}>
                {sig.label}
              </div>
            ))}
          </div>

          {/* Editorial Overlapping Image */}
          <div className={styles.overlapImage}>
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop"
              alt="Candidate Context"
              fill
              sizes="(max-width: 1024px) 220px, 250px"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

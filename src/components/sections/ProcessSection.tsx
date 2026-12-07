"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProcessSection.module.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: "01", title: "DISCOVER", desc: "Find meaningful signals." },
  { num: "02", title: "UNDERSTAND", desc: "Build context." },
  { num: "03", title: "MATCH", desc: "Connect people with relevant opportunities." },
  { num: "04", title: "CONNECT", desc: "Move conversations forward." },
  { num: "05", title: "DECIDE", desc: "Make informed decisions." },
  { num: "06", title: "MOVE", desc: "Turn the next step into momentum." }
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!sectionRef.current || !trackRef.current || !progressRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // The total amount to scroll horizontally is the width of the track minus the viewport width
      const getScrollAmount = () => -(trackRef.current!.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${trackRef.current!.scrollWidth}`,
          scrub: 1,
          pin: true,
        },
      });

      // Translate the track left
      tl.to(trackRef.current, {
        x: getScrollAmount,
        ease: "none",
      }, 0);

      // Expand the progress line
      tl.to(progressRef.current, {
        width: () => trackRef.current!.scrollWidth,
        ease: "none",
      }, 0);

      // Light up steps based on their horizontal position relative to viewport center
      stepsRef.current.forEach((step) => {
        if (!step) return;

        ScrollTrigger.create({
          trigger: step,
          containerAnimation: tl,
          start: "left center", // when left of step hits center of viewport
          onEnter: () => step.classList.add(styles.active),
          onLeaveBack: () => step.classList.remove(styles.active),
        });
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      stepsRef.current.forEach((step) => step?.classList.add(styles.active));
      gsap.set(progressRef.current, { width: "100%" });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.processSection} id="how-it-works">
      <div className={styles.stickyContainer}>
        
        <div className={styles.header}>From Signal To Next Move</div>

        <div className={styles.timelineLine} />
        <div ref={progressRef} className={styles.timelineProgress} />

        <div ref={trackRef} className={styles.horizontalTrack}>
          {steps.map((step, i) => (
            <div 
              key={i} 
              className={styles.step}
              ref={(el) => { stepsRef.current[i] = el; }}
            >
              <div className={styles.stepNum}>{step.num}</div>
              <div className={styles.stepDot} />
              <div className={styles.stepContent}>
                <div className={styles.stepTitle}>{step.title}</div>
                <div className={styles.stepDesc}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

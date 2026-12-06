"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEarlyAccess } from "@/components/providers/EarlyAccessProvider";
import styles from "./FinalCTA.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const { openModal } = useEarlyAccess();

  useGSAP(() => {
    if (!sectionRef.current || !contentRef.current || !bgRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });

      tl.to(bgRef.current, {
        scale: 1,
        opacity: 0.15,
        duration: 2,
        ease: "power2.out",
      }, 0);

      tl.to(contentRef.current!.children, {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power2.out",
      }, 0.2);
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(bgRef.current, { scale: 1, opacity: 0.15 });
      gsap.set(contentRef.current!.children, { y: 0, opacity: 1 });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={clsx("theme-dark", styles.ctaSection)} id="cta">
      <div ref={bgRef} className={styles.bgVisual} />
      
      <div ref={contentRef} className={styles.content}>
        <div className={styles.label}>YOUR NEXT MOVE STARTS HERE.</div>
        
        <h2 className={styles.headline}>
          <span>FIND THE</span>
          <span>RIGHT FLOW.</span>
        </h2>
        
        <p className={styles.subheadline}>
          Whether you&apos;re building your next career move or your next team, HireFlow helps bring the right signals together.
        </p>
        
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => openModal("candidate")}
          >
            Explore Opportunities
          </button>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => openModal("recruiter")}
          >
            For Recruiters
          </button>
        </div>
      </div>
    </section>
  );
}

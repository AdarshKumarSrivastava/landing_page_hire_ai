"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProductReveal.module.css";
import { ROUTES } from "@/lib/routes";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

export default function ProductReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!sectionRef.current || !cardRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced) {
      gsap.fromTo(
        cardRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="opportunities">
      <div className={styles.container}>
        <div ref={cardRef} className={styles.splitCard}>
          
          {/* LEFT: Content & CTA */}
          <div className={styles.contentPane}>
            <div className={styles.tag}>
              <span className={styles.tagIcon}>💼</span> Careers
            </div>
            
            <h2 className={styles.title}>Open positions</h2>
            
            <p className={styles.description}>
              Apply once — AI screening and interviews take it from there. Every step names who it&apos;s waiting on and when it closes.
            </p>

            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.checkIcon}>✓</span> One application per role
              </div>
              <div className={styles.feature}>
                <span className={styles.checkIcon}>✓</span> Evidence-backed screening
              </div>
              <div className={styles.feature}>
                <span className={styles.checkIcon}>✓</span> Track every stage
              </div>
            </div>
            
            <div className={styles.ctaContainer}>
              <button 
                className={styles.cta}
                onClick={() => router.push(ROUTES.OPPORTUNITIES)}
              >
                View Open Roles
              </button>
              <p className={styles.footerText}>
                <span className={styles.bold}>11</span> roles are open right now.
              </p>
            </div>
          </div>

          {/* RIGHT: Opportunity Visualization */}
          <div className={styles.visualPane}>
            <div className={styles.opportunityCard}>
              <div className={styles.oppHeader}>
                <span className={styles.oppRole}>ROLE</span>
                <span className={styles.oppStatus}>Open</span>
              </div>
              <h3 className={styles.oppTitle}>Senior Frontend Engineer</h3>
              
              <div className={styles.oppSection}>
                <div className={styles.oppSectionLabel}>MATCH SIGNALS</div>
                <div className={styles.oppSignals}>
                  <span className={styles.oppSignal}>React</span>
                  <span className={styles.oppSignal}>Performance</span>
                  <span className={styles.oppSignal}>AI Platform</span>
                </div>
              </div>

              <div className={styles.oppFooter}>
                <span className={styles.oppAction}>VIEW ROLE →</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

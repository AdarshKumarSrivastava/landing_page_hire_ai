"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./AIMatching.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function AIMatching() {
  const sectionRef = useRef<HTMLElement>(null);
  const introContentRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const signalVisualRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    // Simple reveal-on-scroll for each block — no pinning, no invisible content
    const blocks = [
      introContentRef.current,
      profileRef.current,
      statementRef.current,
      signalVisualRef.current,
      journeyRef.current,
      ctaRef.current,
    ].filter(Boolean);

    blocks.forEach((block) => {
      gsap.fromTo(
        block,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="candidates">
      
      {/* ═══════════════════════════════════════
          CHAPTER 1: Introduction
          ═══════════════════════════════════════ */}
      <div className={styles.introArea}>
        <div className={styles.container}>
          <div className={styles.introGrid}>
            
            <div ref={introContentRef} className={styles.introContent}>
              <div className={styles.eyebrow}>FOR CANDIDATES</div>
              <h2 className={styles.headline}>
                Your next move starts with context.
              </h2>
              <p className={styles.introBody}>
                HireFlow looks beyond keywords to understand your experience, direction and goals — then helps surface opportunities that make sense for where you want to go next.
              </p>
            </div>

            {/* Candidate Intelligence Visualization */}
            <div ref={profileRef} className={styles.profileVisual}>
              <div className={styles.profileCard}>
                <div className={styles.profileBadge}>CANDIDATE SIGNAL</div>
                <div className={styles.profileName}>Senior Product Engineer</div>
                <div className={styles.profileYears}>8+ years experience</div>

                <div className={styles.profileSignals}>
                  <span className={styles.signal}>React</span>
                  <span className={styles.signal}>Node.js</span>
                  <span className={styles.signal}>AI</span>
                  <span className={styles.signal}>Product Strategy</span>
                </div>

                <div className={styles.profileDetails}>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>EXPERIENCE</span>
                    <span className={styles.detailValue}>8+ years</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>SKILLS</span>
                    <span className={styles.detailValue}>React, Node.js, AI</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>DIRECTION</span>
                    <span className={styles.detailValue}>Product + AI Leadership</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>TRAJECTORY</span>
                    <span className={styles.detailValue}>Engineering → Product → AI</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>LOCATION</span>
                    <span className={styles.detailValue}>Remote / Open to relocation</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          CHAPTER 2: Editorial Statement
          ═══════════════════════════════════════ */}
      <div className={styles.statementArea}>
        <div className={styles.container}>
          <div ref={statementRef} className={styles.statementGrid}>
            <div className={styles.statementContent}>
              <h3 className={styles.statementHeadline}>
                More than a<br />keyword match.
              </h3>
              <p className={styles.statementBody}>
                A career is shaped by experience, ambition, context and timing. HireFlow brings those signals together.
              </p>
            </div>

            {/* Signal → Opportunity Connection */}
            <div ref={signalVisualRef} className={styles.connectionVisual}>
              <div className={styles.connectionNode}>
                <div className={styles.connectionLabel}>CANDIDATE</div>
                <div className={styles.connectionValue}>Senior Product Engineer</div>
                <div className={styles.connectionMeta}>React / AI / 8+ years</div>
              </div>

              <div className={styles.connectionFlow}>
                <div className={styles.flowLine} />
                <div className={styles.flowDot} />
                <div className={styles.flowLabel}>SIGNALS</div>
                <div className={styles.flowLine} />
                <div className={styles.flowDot} />
                <div className={styles.flowLabel}>CONTEXT</div>
                <div className={styles.flowLine} />
              </div>

              <div className={styles.connectionNode}>
                <div className={styles.connectionLabel}>OPPORTUNITY</div>
                <div className={styles.connectionValue}>Principal Frontend Engineer</div>
                <div className={styles.connectionMeta}>AI Platform</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          CHAPTER 3: The Candidate Journey
          ═══════════════════════════════════════ */}
      <div className={styles.journeyArea}>
        <div className={styles.container}>
          <div ref={journeyRef} className={styles.journeyContent}>
            <div className={styles.journeyTimeline}>
              
              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>01</div>
                <div className={styles.timelineLine} />
                <div className={styles.timelineText}>
                  <h4 className={styles.timelineTitle}>DISCOVER</h4>
                  <p className={styles.timelineDesc}>Relevant opportunities surface from the signals that matter — not keyword spam.</p>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>02</div>
                <div className={styles.timelineLine} />
                <div className={styles.timelineText}>
                  <h4 className={styles.timelineTitle}>UNDERSTAND</h4>
                  <p className={styles.timelineDesc}>Experience, skills and career direction provide context beyond your resume.</p>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>03</div>
                <div className={styles.timelineLine} />
                <div className={styles.timelineText}>
                  <h4 className={styles.timelineTitle}>APPLY</h4>
                  <p className={styles.timelineDesc}>One connected application. No re-entering the same information.</p>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>04</div>
                <div className={styles.timelineLine} />
                <div className={styles.timelineText}>
                  <h4 className={styles.timelineTitle}>TRACK</h4>
                  <p className={styles.timelineDesc}>Every stage visible. Know where you are and what comes next.</p>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={styles.timelineNumber}>05</div>
                <div className={styles.timelineLine} />
                <div className={styles.timelineText}>
                  <h4 className={styles.timelineTitle}>MOVE FORWARD</h4>
                  <p className={styles.timelineDesc}>Turn the right opportunity into the next chapter of your career.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          CHAPTER 4: CTA
          ═══════════════════════════════════════ */}
      <div className={styles.ctaArea}>
        <div className={styles.container}>
          <div ref={ctaRef} className={styles.ctaContent}>
            <a href="#opportunities" className={styles.ctaButton}>
              Explore Opportunities
            </a>
            <a href="#system" className={styles.ctaSecondary}>
              See how it works
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}

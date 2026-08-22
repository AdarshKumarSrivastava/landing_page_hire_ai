"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import styles from "./HireFlowExperience.module.css";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function HireFlowExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const supportRef = useRef<HTMLParagraphElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodeRef = useRef<SVGCircleElement>(null);
  
  const stage1Ref = useRef<HTMLDivElement>(null);
  const stage2Ref = useRef<HTMLDivElement>(null);
  const stage3Ref = useRef<HTMLDivElement>(null);
  const stage4Ref = useRef<HTMLDivElement>(null);
  const stage5Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      // ═══════════════════════════════════════════════
      // SYSTEM A: Content Reveal (trigger-based, NOT scrub)
      // Content enters calmly as section reaches viewport.
      // ═══════════════════════════════════════════════

      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",    // Section enters viewport
          toggleActions: "play none none none",  // Play once, don't scrub
        },
      });

      // Step 1: Eyebrow fades in
      revealTl.fromTo(eyebrowRef.current, 
        { opacity: 0, y: 20 }, 
        { opacity: 0.7, y: 0, duration: 0.6, ease: "power3.out" }
      );

      // Step 2: Headline reveals
      revealTl.fromTo(headlineRef.current, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.3"
      );

      // Step 3: Supporting copy
      revealTl.fromTo(supportRef.current, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        "-=0.4"
      );

      // Step 4: Discover enters
      revealTl.fromTo(stage1Ref.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.3"
      );

      // Step 5: Understand enters
      revealTl.fromTo(stage2Ref.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      );

      // ═══════════════════════════════════════════════
      // SYSTEM B: Flow Interaction (scrub-based)
      // Only activates AFTER content has settled.
      // ═══════════════════════════════════════════════

      if (isDesktop && pathRef.current && nodeRef.current) {
        // Initially hide the signal node — it appears only when flow starts
        gsap.set(nodeRef.current, { opacity: 0 });

        // Stages 3-5 start slightly subdued (they reveal via scroll)
        gsap.set([stage3Ref.current, stage4Ref.current, stage5Ref.current], {
          opacity: 0.15,
          y: 15,
        });

        const flowTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=200%",       // 200vh of scroll depth for the flow
            pin: true,
            scrub: 1,
            // Small delay: pin only after section has been at top for a moment
          },
        });

        // Phase 0 (0–1): Signal node appears and begins travelling
        flowTl.to(nodeRef.current, { opacity: 1, duration: 0.5 }, 0);

        // Animate node along SVG path across the entire timeline
        flowTl.to(nodeRef.current, {
          motionPath: {
            path: pathRef.current,
            align: pathRef.current,
            alignOrigin: [0.5, 0.5],
          },
          duration: 10,
          ease: "none",
        }, 0);

        // Phase 1 (0.5–2): Discover becomes emphasized
        flowTl.to(stage1Ref.current, { 
          scale: 1.02, duration: 1 
        }, 0.5);
        flowTl.to(stage1Ref.current, { 
          scale: 1, duration: 0.5 
        }, 1.5);

        // Phase 2 (2–3.5): Understand becomes emphasized
        flowTl.to(stage2Ref.current, { 
          scale: 1.02, duration: 1 
        }, 2);
        flowTl.to(stage2Ref.current, { 
          scale: 1, duration: 0.5 
        }, 3);

        // Phase 3 (3.5–5.5): Match enters — the visual climax
        flowTl.to(stage3Ref.current, { 
          opacity: 1, y: 0, duration: 1.2 
        }, 3.5);

        // Phase 4 (5.5–7.5): Connect enters
        flowTl.to(stage4Ref.current, { 
          opacity: 1, y: 0, duration: 1 
        }, 5.5);

        // Phase 5 (7.5–9.5): Move Forward enters
        flowTl.to(stage5Ref.current, { 
          opacity: 1, y: 0, duration: 1 
        }, 7.5);

        // Phase 6 (9.5–10): Signal fades as section exits
        flowTl.to(nodeRef.current, { opacity: 0, duration: 0.5 }, 9.5);

      } else {
        // Mobile / Tablet: Simple scroll-triggered reveals, no pinning
        const mobileStages = [stage3Ref.current, stage4Ref.current, stage5Ref.current];
        mobileStages.forEach((stage) => {
          if (!stage) return;
          gsap.fromTo(stage,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: stage,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }

      // Ensure ScrollTrigger recalculates after all content is laid out
      ScrollTrigger.refresh();

    }, sectionRef); // Context scoped to sectionRef

    return () => {
      ctx.revert(); // Clean kill of ALL animations + ScrollTriggers in this scope
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="system">
      <div className={styles.container}>
        
        <header ref={headerRef} className={styles.header}>
          <div ref={eyebrowRef} className={styles.eyebrow}>THE HIRE FLOW SYSTEM</div>
          <h2 ref={headlineRef} className={styles.headline}>ONE FLOW.<br />EVERY STEP.</h2>
          <p ref={supportRef} className={styles.supportingCopy}>
            From the first signal to the next opportunity, every step stays connected, contextual and visible.
          </p>
        </header>

        <div className={styles.stageGrid}>
          
          {/* SVG Connection Path (Desktop only) */}
          <div className={styles.svgWrapper}>
            <svg width="100%" height="100%" viewBox="0 0 1600 800" preserveAspectRatio="none" className={styles.connectionSvg}>
              <path 
                ref={pathRef}
                d="M 150 50 C 150 150, 1000 50, 1000 200 C 1000 350, 800 450, 800 600 C 800 700, 250 500, 250 700 C 250 800, 1350 700, 1350 750" 
                fill="none" 
                stroke="rgba(244, 240, 230, 0.15)" 
                strokeWidth="2"
              />
              {/* Signal node: hidden by CSS, revealed by GSAP System B */}
              <circle ref={nodeRef} className={styles.signalNode} r="5" fill="var(--accent)" />
            </svg>
          </div>

          {/* 01 DISCOVER (Left Top) */}
          <div className={`${styles.stage} ${styles.stageDiscover}`} ref={stage1Ref}>
            <div className={styles.stageHeader}>
              <span className={styles.stageNumber}>01</span>
              <div>
                <h3 className={styles.stageTitle}>DISCOVER</h3>
                <p className={styles.stageSubtitle}>Find the signals that matter.</p>
              </div>
            </div>
            <p className={styles.stageDesc}>
              HireFlow surfaces relevant career and opportunity signals without forcing candidates to search through endless noise.
            </p>
            
            <div className={styles.visualPanel}>
              <div className={styles.microLabel}>CANDIDATE SIGNAL</div>
              <div className={styles.visualTitle}>Senior Product Engineer</div>
              <div className={styles.signalWeb}>
                <span className={styles.signalPill}>React</span>
                <span className={styles.signalPill}>AI</span>
                <span className={styles.signalPill}>Product</span>
                <span className={styles.signalPill}>8+ years</span>
                <span className={styles.signalPill}>Leadership</span>
                <span className={styles.signalPill}>Remote</span>
              </div>
            </div>
          </div>

          {/* 02 UNDERSTAND (Right Top-Middle) */}
          <div className={`${styles.stage} ${styles.stageUnderstand}`} ref={stage2Ref}>
            <div className={styles.stageHeader}>
              <span className={styles.stageNumber}>02</span>
              <div>
                <h3 className={styles.stageTitle}>UNDERSTAND</h3>
                <p className={styles.stageSubtitle}>Context changes everything.</p>
              </div>
            </div>
            <p className={styles.stageDesc}>
              Go beyond keywords. Understand experience, aspiration, skills and career trajectory as one connected profile.
            </p>
            
            <div className={styles.visualPanelDark}>
              <div className={styles.contextList}>
                <div className={styles.contextRow}>
                  <span className={styles.contextLabel}>EXPERIENCE</span>
                  <span className={styles.contextValue}>8+ years</span>
                </div>
                <div className={styles.contextRow}>
                  <span className={styles.contextLabel}>SKILLS</span>
                  <span className={styles.contextValue}>React, Node.js, AI</span>
                </div>
                <div className={styles.contextRow}>
                  <span className={styles.contextLabel}>DIRECTION</span>
                  <span className={styles.contextValue}>Product / AI Leadership</span>
                </div>
                <div className={styles.contextRow}>
                  <span className={styles.contextLabel}>TRAJECTORY</span>
                  <span className={styles.contextValue}>Engineering → Product → AI</span>
                </div>
              </div>
            </div>
          </div>

          {/* 03 MATCH (Center) */}
          <div className={`${styles.stage} ${styles.stageMatch}`} ref={stage3Ref}>
            <div className={styles.stageHeaderCenter}>
              <span className={styles.stageNumberCenter}>03</span>
              <h3 className={styles.stageTitle}>MATCH</h3>
              <p className={styles.stageSubtitle}>Relevance, not volume.</p>
            </div>
            
            <div className={styles.matchVisual}>
              <div className={styles.matchCard}>
                <div className={styles.microLabel}>CANDIDATE</div>
                <div className={styles.matchEntity}>Product Engineer</div>
                <div className={styles.matchDetail}>8+ years • React / AI</div>
              </div>
              
              <div className={styles.matchConnector}>
                <div className={styles.matchLine} />
                <div className={styles.matchBadge}>MATCH</div>
                <div className={styles.matchLine} />
              </div>

              <div className={styles.matchCard}>
                <div className={styles.microLabel}>OPPORTUNITY</div>
                <div className={styles.matchEntity}>Principal Frontend Engineer</div>
                <div className={styles.matchDetail}>AI Platform</div>
              </div>
            </div>
          </div>

          {/* 04 CONNECT (Left Bottom) */}
          <div className={`${styles.stage} ${styles.stageConnect}`} ref={stage4Ref}>
            <div className={styles.stageHeader}>
              <span className={styles.stageNumber}>04</span>
              <div>
                <h3 className={styles.stageTitle}>CONNECT</h3>
                <p className={styles.stageSubtitle}>Turn relevance into action.</p>
              </div>
            </div>
            
            <div className={styles.processVisual}>
              <div className={styles.processStep}>
                <span className={styles.processNum}>01</span>
                <span className={styles.processLabel}>APPLY</span>
              </div>
              <div className={styles.processArrow}>→</div>
              <div className={styles.processStep}>
                <span className={styles.processNum}>02</span>
                <span className={styles.processLabel}>SCREEN</span>
              </div>
              <div className={styles.processArrow}>→</div>
              <div className={styles.processStep}>
                <span className={styles.processNum}>03</span>
                <span className={styles.processLabel}>INTERVIEW</span>
              </div>
              <div className={styles.processArrow}>→</div>
              <div className={styles.processStep}>
                <span className={styles.processNum}>04</span>
                <span className={styles.processLabel}>DECISION</span>
              </div>
            </div>
          </div>

          {/* 05 MOVE FORWARD (Right Bottom) */}
          <div className={`${styles.stage} ${styles.stageMoveForward}`} ref={stage5Ref}>
            <div className={styles.stageHeader}>
              <span className={styles.stageNumber}>05</span>
              <div>
                <h3 className={styles.stageTitle}>MOVE FORWARD</h3>
                <p className={styles.stageSubtitle}>One connected journey.</p>
              </div>
            </div>
            
            <div className={styles.forwardVisual}>
              <div className={styles.forwardBox}>CURRENT ROLE</div>
              <div className={styles.forwardFlow}>
                <div className={styles.forwardArrow}>↓</div>
                <div className={styles.forwardSystem}>HIRE FLOW</div>
                <div className={styles.forwardArrow}>↓</div>
              </div>
              <div className={styles.forwardBoxActive}>NEXT OPPORTUNITY</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

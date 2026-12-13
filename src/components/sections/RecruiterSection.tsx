"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEarlyAccess } from "@/components/providers/EarlyAccessProvider";
import styles from "./RecruiterSection.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

const stages = ["JOB", "REQUIREMENTS", "TALENT SIGNALS", "SHORTLIST", "ENGAGEMENT", "INTERVIEW", "HIRE"];

const candidates = [
  { initials: "AR", name: "Alex Rivera", role: "Senior Product Engineer", score: "Strong Signal" },
  { initials: "SJ", name: "Sarah Jenkins", role: "Frontend Lead", score: "High Context" },
  { initials: "MK", name: "Michael Kim", role: "Principal Engineer", score: "Culture Match" }
];

export default function RecruiterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const pillsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { openModal } = useEarlyAccess();

  useGSAP(() => {
    if (!sectionRef.current || !boardRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "center center",
          scrub: 1,
        },
      });

      // 1. Board tilts up
      tl.from(boardRef.current, {
        rotateX: 20,
        rotateY: 20,
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power2.out",
      });

      // 2. Light up stages one by one
      tl.to(pillsRef.current, {
        className: `+=${styles.active}`, // Adds active class
        stagger: 0.1,
        duration: 0.5,
      }, "-=0.5");

      // 3. Reveal candidate rows
      tl.to(rowsRef.current, {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 0.8,
        ease: "back.out(1.5)",
      }, "-=0.2");
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      pillsRef.current.forEach((pill) => pill?.classList.add(styles.active));
      gsap.set(rowsRef.current, { y: 0, opacity: 1 });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.recruiterSection} id="recruiters">
      <div className={clsx("container", styles.container)}>
        
        <div className={styles.textContent}>
          <h2 className={clsx(styles.headline, "font-editorial")}>
            <span>LESS SEARCH.</span>
            <span>MORE SIGNAL.</span>
          </h2>
          <p className={styles.subheadline}>
            Stop sifting through keyword matches. HireFlow surfaces candidates where experience, context, and timing align with your opportunity.
          </p>
        </div>

        <div className={styles.uiWrapper}>
          <div ref={boardRef} className={styles.uiBoard}>
            
            <div className={styles.uiHeader}>
              <div>
                <div className={styles.jobTitle}>Principal Frontend Engineer</div>
                <div className={styles.jobMeta}>AI Platform • Remote</div>
              </div>
              <div className={styles.jobMeta}>32 Signals Found</div>
            </div>

            <div className={styles.workflowStages}>
              {stages.map((stage, i) => (
                <div 
                  key={i} 
                  className={styles.stagePill}
                  ref={(el) => { pillsRef.current[i] = el; }}
                >
                  {stage}
                </div>
              ))}
            </div>

            <div className={styles.candidateList}>
              {candidates.map((cand, i) => (
                <button
                  key={cand.name}
                  type="button"
                  className={styles.candidateRow}
                  ref={(el) => { rowsRef.current[i] = el; }}
                  onClick={() => openModal("recruiter", `Pipeline Signal: ${cand.name} (${cand.role})`)}
                >
                  <div className={styles.candidateInfo}>
                    <div className={styles.avatar}>{cand.initials}</div>
                    <div className={styles.candidateText}>
                      <div className={styles.name}>{cand.name}</div>
                      <div className={styles.role}>{cand.role}</div>
                    </div>
                  </div>
                  <div className={styles.matchScore}>
                    <span className={styles.scoreDot} />
                    {cand.score}
                  </div>
                </button>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

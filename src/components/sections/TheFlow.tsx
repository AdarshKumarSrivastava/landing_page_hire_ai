"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./TheFlow.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

const stages = [
  {
    num: "01",
    title: "DISCOVER",
    desc: "Relevant opportunities surface from the signals that matter — not keyword spam."
  },
  {
    num: "02",
    title: "UNDERSTAND",
    desc: "Experience, skills and career direction provide context beyond your resume."
  },
  {
    num: "03",
    title: "MATCH",
    desc: "The underlying context connects people to roles where they will truly thrive."
  },
  {
    num: "04",
    title: "CONNECT",
    desc: "Move conversations forward with shared understanding on both sides."
  },
  {
    num: "05",
    title: "MOVE FORWARD",
    desc: "Turn the right opportunity into the next chapter of your career."
  }
];

export default function TheFlow() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!sectionRef.current || !progressRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Line drawing animation
      gsap.to(progressRef.current, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
      });

      // Light up each stage as the line passes it
      stagesRef.current.forEach((stage) => {
        if (!stage) return;

        ScrollTrigger.create({
          trigger: stage,
          start: "top center+=100", // When stage reaches near center
          end: "bottom top",
          onEnter: () => stage.classList.add(styles.active),
          onLeaveBack: () => stage.classList.remove(styles.active),
        });
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(progressRef.current, { height: "100%" });
      stagesRef.current.forEach((stage) => stage?.classList.add(styles.active));
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={clsx(styles.flowSection, "theme-dark pt-section pb-section")}>
      <div className="container">
        <div className={styles.intro}>
          <h2 className={clsx(styles.headline, "font-editorial")}>
            ONE FLOW. EVERY STEP.
          </h2>
          <p className={styles.subheadline}>
            From the first signal to the next opportunity, every step stays connected, contextual and visible.
          </p>
        </div>

        <div className={styles.flowContainer}>
          {/* Center Track */}
          <div ref={trackRef} className={styles.flowTrack}>
            <div ref={progressRef} className={styles.flowProgress}>
              <div className={styles.signalNode} />
            </div>
          </div>

          <div className={styles.stageList}>
            {stages.map((stage, i) => (
              <div 
                key={i} 
                className={styles.stage}
                ref={(el) => { stagesRef.current[i] = el; }}
              >
                <div className={styles.stageNumber}>{stage.num}</div>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <p className={styles.stageDesc}>{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

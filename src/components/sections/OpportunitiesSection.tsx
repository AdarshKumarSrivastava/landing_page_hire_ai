"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEarlyAccess } from "@/components/providers/EarlyAccessProvider";
import styles from "./OpportunitiesSection.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

const opportunities = [
  {
    title: "Principal Frontend Engineer",
    team: "AI Platform",
    meta: ["Remote", "$180k - $220k"],
    tags: ["Leadership", "React", "Systems", "Product"],
  },
  {
    title: "Senior Product Designer",
    team: "Candidate Experience",
    meta: ["New York / Hybrid", "$150k - $190k"],
    tags: ["Figma", "UX Strategy", "Prototyping", "Design Systems"],
  },
  {
    title: "Machine Learning Engineer",
    team: "Matching Intelligence",
    meta: ["Remote", "$170k - $210k"],
    tags: ["Python", "PyTorch", "NLP", "Data Pipeline"],
  },
];

export default function OpportunitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { openModal } = useEarlyAccess();

  useGSAP(() => {
    if (!sectionRef.current || !stackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Set initial states for cards in the stack
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.set(card, {
          y: i * 30, // Each card sits slightly lower
          scale: 1 - i * 0.05, // Each card is slightly smaller
          zIndex: opportunities.length - i,
          opacity: 1 - i * 0.2,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      // Animate each card (except the last one which just arrives at the front)
      opportunities.forEach((_, i) => {
        if (i === opportunities.length - 1) return;

        const currentCard = cardsRef.current[i];
        const nextCards = cardsRef.current.slice(i + 1);

        tl.to(currentCard, {
          y: -100,
          opacity: 0,
          scale: 1.05,
          duration: 1,
          ease: "power2.inOut",
        }, `stage${i}`);

        // Move next cards up in the stack
        nextCards.forEach((card, nextIndex) => {
          tl.to(card, {
            y: nextIndex * 30,
            scale: 1 - nextIndex * 0.05,
            opacity: 1 - nextIndex * 0.2,
            duration: 1,
            ease: "power2.inOut",
          }, `stage${i}`);
        });
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, { y: 0, scale: 1, opacity: 1 });
      });
    });
  }, { scope: sectionRef });

  const handleCardSelect = (title: string, team: string) => {
    openModal("candidate", `${title} — ${team}`);
  };

  return (
    <section ref={sectionRef} className={styles.opportunitiesSection} id="opportunities">
      <div className={styles.stickyContainer}>
        <div className={styles.header}>
          <h2 className={clsx(styles.headline, "font-editorial")}>
            THE RIGHT ROLE FEELS DIFFERENT.
          </h2>
        </div>

        <div ref={stackRef} className={styles.stackArea}>
          {opportunities.map((opp, i) => (
            <div
              key={opp.title}
              className={styles.card}
              ref={(el) => { cardsRef.current[i] = el; }}
              role="button"
              tabIndex={0}
              aria-label={`Request introduction for ${opp.title} on ${opp.team}`}
              onClick={() => handleCardSelect(opp.title, opp.team)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCardSelect(opp.title, opp.team);
                }
              }}
            >
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.jobTitle}>{opp.title}</h3>
                  <div className={styles.jobTeam}>{opp.team}</div>
                </div>
                <div className={styles.jobMeta}>
                  {opp.meta.map((m, j) => <span key={j}>{m}</span>)}
                </div>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.tags}>
                  {opp.tags.map((tag, j) => (
                    <span key={j} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <span className={styles.cardAction}>
                  Request Intro <ArrowUpRight size={15} />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctaArea}>
          <button
            type="button"
            className={styles.exploreBtn}
            onClick={() => openModal("candidate", "Curated Role Matching")}
          >
            Explore Opportunities
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ProductExperience.module.css";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

interface StagePreview {
  code: string;
  label: string;
  title: string;
  subtitle: string;
  metricLabel: string;
  metricValue: string;
  rows: {
    name: string;
    detail: string;
    badge: string;
    highlighted?: boolean;
  }[];
}

const stages: StagePreview[] = [
  {
    code: "01",
    label: "DISCOVER",
    title: "Signal Intake — Principal Frontend Engineer",
    subtitle: "Context parsed across 1,420 profiles without keyword spam",
    metricLabel: "High-Signal Matches",
    metricValue: "32",
    rows: [
      { name: "Systems Architecture", detail: "React 19 • Design Systems • Perf", badge: "Core Signal", highlighted: true },
      { name: "Leadership Trajectory", detail: "Led 8-person product UI team", badge: "Verified" },
      { name: "Remote Readiness", detail: "Async-first • US/EU overlap", badge: "Aligned" },
    ],
  },
  {
    code: "02",
    label: "SHORTLIST",
    title: "Curated Shortlist — Top Resonance",
    subtitle: "Ranked by experience depth, trajectory, and role timing",
    metricLabel: "Shortlist Precision",
    metricValue: "96%",
    rows: [
      { name: "Alex Rivera", detail: "8 yrs • Ex-Linear / Stripe Design Systems", badge: "Strong Signal", highlighted: true },
      { name: "Sarah Jenkins", detail: "7 yrs • Staff UI Architect, AI Workflows", badge: "High Context" },
      { name: "Michael Kim", detail: "10 yrs • Principal WebGL & Motion Lead", badge: "Culture Match" },
    ],
  },
  {
    code: "03",
    label: "ENGAGE",
    title: "Contextual Introduction — Mutual Opt-In",
    subtitle: "Transparent role briefs replace cold generic templates",
    metricLabel: "Response Rate",
    metricValue: "84%",
    rows: [
      { name: "Intro Sent to Alex Rivera", detail: "Includes engineering charter & comp band", badge: "Accepted", highlighted: true },
      { name: "Mutual Context Brief", detail: "Shared product roadmap & team topology", badge: "Reviewed" },
      { name: "Calendar Sync", detail: "30-min founder & eng lead chat", badge: "Scheduled" },
    ],
  },
  {
    code: "04",
    label: "INTERVIEW",
    title: "Structured Evaluation — Live Rubric",
    subtitle: "Focused conversations around real product problems",
    metricLabel: "Cycle Time",
    metricValue: "9 Days",
    rows: [
      { name: "Architecture Deep-Dive", detail: "Completed with VP of Engineering", badge: "Strong Hire", highlighted: true },
      { name: "Product Collaboration", detail: "Cross-functional design pairing", badge: "Completed" },
      { name: "Executive Alignment", detail: "Final mission & scope sync", badge: "Up Next" },
    ],
  },
  {
    code: "05",
    label: "DECISION",
    title: "Offer & Onboarding Momentum",
    subtitle: "Clear expectations on both sides from day one",
    metricLabel: "Offer Acceptance",
    metricValue: "94%",
    rows: [
      { name: "Principal Frontend Engineer", detail: "$205k base + 0.35% equity • Remote", badge: "Offer Extended", highlighted: true },
      { name: "90-Day Impact Plan", detail: "Co-authored with hiring lead", badge: "Ready" },
      { name: "Start Date Confirmed", detail: "Seamless ATS & HRIS handoff", badge: "Active Flow" },
    ],
  },
];

export default function ProductExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    if (!sectionRef.current) return;

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const nextIndex = Math.min(
          Math.floor(self.progress * stages.length),
          stages.length - 1
        );
        setActiveIndex(nextIndex);
      },
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.productSection}>
      <div className={styles.stickyContainer}>
        <div className={styles.header}>
          <div className={styles.stateLabel}>
            {stages[activeIndex].code} {stages[activeIndex].label}
          </div>

          <div className={styles.stageTabs} role="tablist" aria-label="Product workflow stages">
            {stages.map((stage, i) => (
              <button
                key={stage.code}
                type="button"
                role="tab"
                aria-selected={activeIndex === i}
                className={clsx(styles.stageTab, activeIndex === i && styles.stageTabActive)}
                onClick={() => setActiveIndex(i)}
              >
                <span className={styles.tabCode}>{stage.code}</span>
                <span className={styles.tabText}>{stage.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.browserMockup}>
          <div className={styles.browserHeader}>
            <div className={styles.windowDots}>
              <div className={styles.dot} />
              <div className={styles.dot} />
              <div className={styles.dot} />
            </div>
            <div className={styles.addressBar}>app.hireflow.ai/flow/{stages[activeIndex].label.toLowerCase()}</div>
          </div>

          <div className={styles.browserBody}>
            {stages.map((stage, i) => (
              <div
                key={stage.code}
                className={clsx(styles.uiState, activeIndex === i && styles.uiStateActive)}
                aria-hidden={activeIndex !== i}
              >
                <div className={styles.stageHeaderCard}>
                  <div>
                    <h3 className={styles.stageTitle}>{stage.title}</h3>
                    <p className={styles.stageSubtitle}>{stage.subtitle}</p>
                  </div>
                  <div className={styles.metricPill}>
                    <span className={styles.metricValue}>{stage.metricValue}</span>
                    <span className={styles.metricLabel}>{stage.metricLabel}</span>
                  </div>
                </div>

                <div className={styles.rowsContainer}>
                  {stage.rows.map((row, j) => (
                    <div
                      key={j}
                      className={clsx(styles.dataRow, row.highlighted && styles.dataRowAccent)}
                    >
                      <div className={styles.rowMain}>
                        <div className={styles.rowName}>{row.name}</div>
                        <div className={styles.rowDetail}>{row.detail}</div>
                      </div>
                      <span className={clsx(styles.rowBadge, row.highlighted && styles.rowBadgeAccent)}>
                        {row.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

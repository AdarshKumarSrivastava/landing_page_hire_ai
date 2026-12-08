"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEarlyAccess, type EarlyAccessRole } from "@/components/providers/EarlyAccessProvider";
import styles from "./TrustSection.module.css";

gsap.registerPlugin(ScrollTrigger);

interface AudienceOption {
  label: string;
  role: EarlyAccessRole;
  context: string;
}

const audiences: AudienceOption[] = [
  { label: "CANDIDATES", role: "candidate", context: "Candidate Early Access" },
  { label: "RECRUITERS", role: "recruiter", context: "Recruiter Workflow Access" },
  { label: "HIRING TEAMS", role: "recruiter", context: "Hiring Team Workspace" },
  { label: "STAFFING ORGANIZATIONS", role: "recruiter", context: "Staffing Partner Access" },
];

export default function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { openModal } = useEarlyAccess();

  useGSAP(() => {
    if (!sectionRef.current || !listRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(listRef.current!.children, {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className={styles.trustSection}>
      <div className="container">
        <div className={styles.label}>BUILT FOR:</div>
        <div ref={listRef} className={styles.audienceList}>
          {audiences.map((audience) => (
            <button
              key={audience.label}
              type="button"
              className={styles.audienceItem}
              onClick={() => openModal(audience.role, audience.context)}
            >
              {audience.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

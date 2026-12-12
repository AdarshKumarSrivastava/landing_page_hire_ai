"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { useEarlyAccess } from "@/components/providers/EarlyAccessProvider";
import styles from "./FAQSection.module.css";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "How does HireFlow AI match candidates with opportunities?",
    answer:
      "HireFlow moves beyond simple keyword matching. Our AI models analyze contextual career trajectories, skill depth, culture alignment, and authentic career aspirations to build high-confidence resonance scores between ambitious talent and top-tier teams.",
  },
  {
    question: "Is candidate data kept confidential and secure?",
    answer:
      "Yes. HireFlow operates with privacy-by-design protocols. Your complete profile and contact information remain private until you explicitly opt in to an introduction or role opportunity.",
  },
  {
    question: "How does HireFlow integrate with existing Applicant Tracking Systems (ATS)?",
    answer:
      "HireFlow offers turnkey two-way synchronization with leading ATS platforms including Greenhouse, Lever, Ashby, and Workday. Pipeline movements, candidate notes, and status updates sync automatically without manual data entry.",
  },
  {
    question: "What distinguishes HireFlow from traditional job boards?",
    answer:
      "Traditional job boards generate high application volumes with low relevance. HireFlow provides precision signal matching, replacing noisy application queues with pre-qualified introductions tailored to both candidate career goals and team needs.",
  },
  {
    question: "Can hiring teams configure bespoke evaluation criteria?",
    answer:
      "Absolutely. Talent leaders and engineering managers can define role rubrics, weighting technical proficiency, leadership capabilities, work preferences, and domain expertise to tailor the matching engine to their organization's standards.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { openModal } = useEarlyAccess();

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = FAQS.length - 1;
    let nextIndex: number | null = null;

    if (e.key === "ArrowDown") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (e.key === "ArrowUp") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section className={clsx(styles.faqSection)} id="faq">
      <div className={clsx("container", styles.container)}>
        <div className={styles.header}>
          <div className={styles.label}>
            <span className={styles.dot} />
            CLARITY & INTELLIGENCE
          </div>
          <h2 className={clsx(styles.headline, "font-editorial")}>
            Frequently Asked Questions
          </h2>
          <p className={styles.subtitle}>
            Everything you need to know about how HireFlow AI transforms the recruitment and hiring lifecycle.
          </p>
        </div>

        <div className={styles.accordion}>
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            const contentId = `faq-content-${index}`;
            const headerId = `faq-header-${index}`;

            return (
              <div
                key={item.question}
                className={clsx(styles.item, isOpen && styles.itemOpen)}
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  type="button"
                  id={headerId}
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => toggleItem(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                >
                  <span className={styles.question}>{item.question}</span>
                  <span className={clsx(styles.iconWrapper, isOpen && styles.iconRotated)}>
                    <ChevronDown size={20} />
                  </span>
                </button>

                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={headerId}
                  className={clsx(styles.contentWrapper, isOpen && styles.contentExpanded)}
                >
                  <div className={styles.contentInner}>
                    <p className={styles.answer}>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.footerPrompt}>
          <span className={styles.promptText}>Still have questions?</span>
          <button
            type="button"
            className={styles.promptLink}
            onClick={() => openModal("recruiter", "General Question & Demo")}
          >
            Talk to our team
          </button>
        </div>
      </div>
    </section>
  );
}

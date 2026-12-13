"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { useEarlyAccess } from "@/components/providers/EarlyAccessProvider";
import { FAQS } from "@/lib/faqs";
import styles from "./FAQSection.module.css";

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

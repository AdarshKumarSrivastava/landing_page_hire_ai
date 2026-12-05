"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import clsx from "clsx";
import styles from "./ScrollProgress.module.css";

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight > 0) {
        const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        setScrollProgress(progress);
      }

      setIsVisible(scrollTop > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // SVG circular progress parameters
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      type="button"
      className={clsx(styles.progressButton, isVisible && styles.visible)}
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      title={`Back to top (${Math.round(scrollProgress)}%)`}
    >
      <svg className={styles.progressRing} width="46" height="46" aria-hidden="true">
        <circle
          className={styles.progressRingBg}
          cx="23"
          cy="23"
          r={radius}
        />
        <circle
          className={styles.progressRingIndicator}
          cx="23"
          cy="23"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <span className={styles.icon}>
        <ArrowUp size={16} />
      </span>
    </button>
  );
}

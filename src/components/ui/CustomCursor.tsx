"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./CustomCursor.module.css";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on mobile/touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      if (cursorRef.current) cursorRef.current.style.display = "none";
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Fast tracking using GSAP quickTo for performance
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3" });

    const moveCursor = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleHoverEnter = () => {
      gsap.to(cursor, { scale: 2, duration: 0.3, ease: "power2.out", opacity: 0.5 });
    };
    
    const handleHoverLeave = () => {
      gsap.to(cursor, { scale: 1, duration: 0.3, ease: "power2.out", opacity: 1 });
    };

    window.addEventListener("mousemove", moveCursor);
    
    // Attach event listeners to all interactive elements
    const interactiveSelectors = "a, button, input, [data-interactive]";
    const interactiveElements = document.querySelectorAll(interactiveSelectors);
    
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverEnter);
      el.addEventListener("mouseleave", handleHoverLeave);
    });

    // Handle dynamically added elements via MutationObserver if necessary, 
    // but for a landing page, applying to the root or listening via delegation is often cleaner.
    // For simplicity, we just use hover states where possible or apply standard scaling.
    
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverEnter);
        el.removeEventListener("mouseleave", handleHoverLeave);
      });
    };
  }, []);

  return <div ref={cursorRef} className={styles.cursor} />;
}

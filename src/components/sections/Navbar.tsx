"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import styles from "./Navbar.module.css";
import clsx from "clsx";

export default function Navbar() {
  const [theme, setTheme] = useState<"cream" | "teal">("cream");

  useEffect(() => {
    // Simple observer to detect dark-themed sections
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const isDark = entry.target.classList.contains("theme-dark");
            setTheme(isDark ? "teal" : "cream");
          }
        });
      },
      {
        rootMargin: "-10% 0px -90% 0px", // Detect what's near the top
      }
    );

    const sections = document.querySelectorAll("section");
    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return (
    <nav className={clsx(styles.navbar, theme === "cream" ? styles.themeCream : styles.themeTeal)}>
      <Link href={ROUTES.HOME} className={styles.logo}>
        HireFlow AI <span className={styles.logoDot} />
      </Link>

      <div className={styles.links}>
        <Link href={ROUTES.OPPORTUNITIES} className={styles.link}>
          Opportunities
        </Link>
        <Link href={ROUTES.CANDIDATES} className={styles.link}>
          For Candidates
        </Link>
        <Link href={ROUTES.RECRUITERS} className={styles.link}>
          For Recruiters
        </Link>
        <Link href={ROUTES.HOW_IT_WORKS} className={styles.link}>
          How It Works
        </Link>
      </div>

      <Link href={ROUTES.OPPORTUNITIES} className={styles.cta}>
        Explore Opportunities
      </Link>
    </nav>
  );
}

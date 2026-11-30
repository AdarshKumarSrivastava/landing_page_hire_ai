"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import styles from "./Navbar.module.css";
import clsx from "clsx";

export default function Navbar() {
  const [theme, setTheme] = useState<"cream" | "teal">("cream");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={styles.header}>
      <nav 
        className={clsx(styles.navbar, theme === "cream" ? styles.themeCream : styles.themeTeal)}
        aria-label="Main Navigation"
      >
        <Link href={ROUTES.HOME} className={styles.logo} onClick={closeMenu}>
          HireFlow AI <span className={styles.logoDot} />
        </Link>

        {/* Desktop Links */}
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

        <div className={styles.navActions}>
          <Link href={ROUTES.OPPORTUNITIES} className={styles.cta}>
            Explore Opportunities
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={styles.menuToggle}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div 
        className={clsx(
          styles.mobileDrawer,
          theme === "cream" ? styles.drawerCream : styles.drawerTeal,
          mobileMenuOpen && styles.drawerOpen
        )}
        aria-hidden={!mobileMenuOpen}
      >
        <div className={styles.mobileLinks}>
          <Link href={ROUTES.OPPORTUNITIES} className={styles.mobileLink} onClick={closeMenu}>
            Opportunities
          </Link>
          <Link href={ROUTES.CANDIDATES} className={styles.mobileLink} onClick={closeMenu}>
            For Candidates
          </Link>
          <Link href={ROUTES.RECRUITERS} className={styles.mobileLink} onClick={closeMenu}>
            For Recruiters
          </Link>
          <Link href={ROUTES.HOW_IT_WORKS} className={styles.mobileLink} onClick={closeMenu}>
            How It Works
          </Link>
          <Link href={ROUTES.OPPORTUNITIES} className={styles.mobileCta} onClick={closeMenu}>
            Explore Opportunities
          </Link>
        </div>
      </div>
    </header>
  );
}

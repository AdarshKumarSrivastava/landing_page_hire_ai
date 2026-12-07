"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { ROUTES } from "@/lib/routes";
import styles from "./Navbar.module.css";
import clsx from "clsx";

const NAV_ITEMS = [
  { href: ROUTES.OPPORTUNITIES, id: "opportunities", label: "Opportunities" },
  { href: ROUTES.CANDIDATES, id: "candidates", label: "For Candidates" },
  { href: ROUTES.RECRUITERS, id: "recruiters", label: "For Recruiters" },
  { href: ROUTES.HOW_IT_WORKS, id: "how-it-works", label: "How It Works" },
] as const;

export default function Navbar() {
  const [theme, setTheme] = useState<"cream" | "teal">("cream");
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    // Detect dark-themed sections and track currently visible section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const isDark = entry.target.classList.contains("theme-dark");
            setTheme(isDark ? "teal" : "cream");
            if (entry.target.id) {
              setActiveSection(entry.target.id);
            }
          }
        });
      },
      {
        rootMargin: "-15% 0px -80% 0px",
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

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu();
    if (href.startsWith("#") && lenis) {
      e.preventDefault();
      lenis.scrollTo(href, { duration: 1.2 });
    }
  };

  return (
    <header className={styles.header}>
      <nav
        className={clsx(styles.navbar, theme === "cream" ? styles.themeCream : styles.themeTeal)}
        aria-label="Main Navigation"
      >
        <Link
          href={ROUTES.HOME}
          className={styles.logo}
          onClick={(e) => {
            closeMenu();
            if (lenis && window.location.pathname === "/") {
              e.preventDefault();
              lenis.scrollTo(0, { duration: 1.1 });
            }
          }}
        >
          HireFlow AI <span className={styles.logoDot} />
        </Link>

        {/* Desktop Links */}
        <div className={styles.links}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={clsx(styles.link, isActive && styles.linkActive)}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleAnchorClick(e, item.href)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className={styles.navActions}>
          <Link
            href={ROUTES.OPPORTUNITIES}
            className={styles.cta}
            onClick={(e) => handleAnchorClick(e, ROUTES.OPPORTUNITIES)}
          >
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
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                tabIndex={mobileMenuOpen ? 0 : -1}
                className={clsx(styles.mobileLink, isActive && styles.mobileLinkActive)}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleAnchorClick(e, item.href)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={ROUTES.OPPORTUNITIES}
            tabIndex={mobileMenuOpen ? 0 : -1}
            className={styles.mobileCta}
            onClick={(e) => handleAnchorClick(e, ROUTES.OPPORTUNITIES)}
          >
            Explore Opportunities
          </Link>
        </div>
      </div>
    </header>
  );
}

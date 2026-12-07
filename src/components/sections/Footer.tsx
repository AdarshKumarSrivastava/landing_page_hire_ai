"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { ROUTES } from "@/lib/routes";
import { useEarlyAccess } from "@/components/providers/EarlyAccessProvider";
import styles from "./Footer.module.css";
import clsx from "clsx";

export default function Footer() {
  const lenis = useLenis();
  const { openModal } = useEarlyAccess();

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && lenis) {
      e.preventDefault();
      lenis.scrollTo(href, { duration: 1.2 });
    }
  };

  return (
    <footer className={clsx("theme-dark", styles.footer)}>
      <div className={styles.signalLine} />

      <div className={clsx("container", styles.container)}>
        <div>
          <Link
            href={ROUTES.HOME}
            className={styles.brand}
            onClick={(e) => {
              if (lenis && window.location.pathname === "/") {
                e.preventDefault();
                lenis.scrollTo(0, { duration: 1.1 });
              }
            }}
          >
            <span className={styles.dot} />
            HireFlow AI
          </Link>
          <div className={styles.meta} suppressHydrationWarning>
            © {new Date().getFullYear()} HireFlow AI. All rights reserved.
          </div>
        </div>

        <div className={styles.links}>
          <Link
            href={ROUTES.OPPORTUNITIES}
            className={styles.link}
            onClick={(e) => handleAnchorClick(e, ROUTES.OPPORTUNITIES)}
          >
            Opportunities
          </Link>
          <Link
            href={ROUTES.CANDIDATES}
            className={styles.link}
            onClick={(e) => handleAnchorClick(e, ROUTES.CANDIDATES)}
          >
            Candidates
          </Link>
          <Link
            href={ROUTES.RECRUITERS}
            className={styles.link}
            onClick={(e) => handleAnchorClick(e, ROUTES.RECRUITERS)}
          >
            Recruiters
          </Link>
          <Link
            href={ROUTES.HOW_IT_WORKS}
            className={styles.link}
            onClick={(e) => handleAnchorClick(e, ROUTES.HOW_IT_WORKS)}
          >
            How It Works
          </Link>
          <Link
            href={ROUTES.FAQ}
            className={styles.link}
            onClick={(e) => handleAnchorClick(e, ROUTES.FAQ)}
          >
            FAQ
          </Link>
          <Link href={ROUTES.PRIVACY} className={styles.link}>
            Privacy
          </Link>
          <Link href={ROUTES.TERMS} className={styles.link}>
            Terms
          </Link>
          <button
            type="button"
            className={styles.link}
            onClick={() => openModal("recruiter", "General Inquiry & Partnership")}
          >
            Contact
          </button>
        </div>
      </div>
    </footer>
  );
}

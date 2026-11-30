import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import styles from "./Footer.module.css";
import clsx from "clsx";

export default function Footer() {
  return (
    <footer className={clsx("theme-dark", styles.footer)}>
      <div className={styles.signalLine} />
      
      <div className={clsx("container", styles.container)}>
        
        <div>
          <Link href={ROUTES.HOME} className={styles.brand}>
            <span className={styles.dot} />
            HireFlow AI
          </Link>
          <div className={styles.meta}>
            © {new Date().getFullYear()} HireFlow AI. All rights reserved.
          </div>
        </div>

        <div className={styles.links}>
          <Link href={ROUTES.OPPORTUNITIES} className={styles.link}>Opportunities</Link>
          <Link href={ROUTES.CANDIDATES} className={styles.link}>Candidates</Link>
          <Link href={ROUTES.RECRUITERS} className={styles.link}>Recruiters</Link>
          <Link href={ROUTES.HOW_IT_WORKS} className={styles.link}>How It Works</Link>
          <Link href={ROUTES.FAQ} className={styles.link}>FAQ</Link>
          <Link href={ROUTES.PRIVACY} className={styles.link}>Privacy</Link>
          <Link href={ROUTES.TERMS} className={styles.link}>Terms</Link>
          <Link href={ROUTES.CONTACT} className={styles.link}>Contact</Link>
        </div>

      </div>
    </footer>
  );
}

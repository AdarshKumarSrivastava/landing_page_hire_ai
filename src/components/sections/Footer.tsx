import Link from "next/link";
import styles from "./Footer.module.css";
import clsx from "clsx";

export default function Footer() {
  return (
    <footer className={clsx("theme-dark", styles.footer)}>
      <div className={styles.signalLine} />
      
      <div className={clsx("container", styles.container)}>
        
        <div>
          <Link href="#home" className={styles.brand}>
            <span className={styles.dot} />
            HireFlow AI
          </Link>
          <div className={styles.meta}>
            © {new Date().getFullYear()} HireFlow AI. All rights reserved.
          </div>
        </div>

        <div className={styles.links}>
          <Link href="#opportunities" className={styles.link}>Opportunities</Link>
          <Link href="#candidates" className={styles.link}>Candidates</Link>
          <Link href="#recruiters" className={styles.link}>Recruiters</Link>
          <Link href="#how-it-works" className={styles.link}>How It Works</Link>
          <Link href="#privacy" className={styles.link}>Privacy</Link>
          <Link href="#terms" className={styles.link}>Terms</Link>
          <Link href="#contact" className={styles.link}>Contact</Link>
        </div>

      </div>
    </footer>
  );
}

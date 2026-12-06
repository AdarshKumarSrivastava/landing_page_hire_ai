import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import styles from "../legal.module.css";
import clsx from "clsx";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How HireFlow AI protects candidate profiles, recruitment signals, and personal data.",
};

const sections = [
  {
    heading: "1. Privacy-by-Design Architecture",
    body: "HireFlow AI collects only the professional context required to connect candidates and hiring teams meaningfully. Candidate identities and private contact details remain shielded until you explicitly choose to share them.",
  },
  {
    heading: "2. How Signals Are Processed",
    body: "Career trajectories, technical capabilities, and role preferences are evaluated to compute contextual resonance scores. We never sell personal data to third-party brokers or external advertising networks.",
  },
  {
    heading: "3. Data Retention & Control",
    body: "You retain complete ownership over your profile and uploaded artifacts. At any point, you may update, export, or permanently delete your account data and associated matching vectors.",
  },
  {
    heading: "4. Security & Compliance",
    body: "All data in transit and at rest is encrypted using industry-standard protocols. Access to organization workspaces is scoped strictly to authorized recruiting team members.",
  },
];

export default function PrivacyPage() {
  return (
    <main id="main-content" className={styles.legalPage}>
      <div className="container">
        <div className={styles.inner}>
          <Link href={ROUTES.HOME} className={styles.backLink}>
            <ArrowLeft size={16} /> Back to HireFlow AI
          </Link>

          <div className={styles.eyebrow}>
            <span className={styles.dot} />
            TRUST & GOVERNANCE
          </div>

          <h1 className={clsx(styles.title, "font-editorial")}>Privacy Policy</h1>
          <p className={styles.updated}>Effective Date: December 2026</p>

          <div className={styles.sections}>
            {sections.map((sec) => (
              <section key={sec.heading} className={styles.section}>
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

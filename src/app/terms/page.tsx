import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import styles from "../legal.module.css";
import clsx from "clsx";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing access to and use of the HireFlow AI talent matching platform.",
};

const sections = [
  {
    heading: "1. Platform Scope",
    body: "HireFlow AI provides intelligent matching, context synthesis, and workflow tooling for candidates, recruiters, and hiring teams. By accessing our platform or requesting early access, you agree to use the service responsibly.",
  },
  {
    heading: "2. Candidate & Recruiter Conduct",
    body: "Users commit to representing career histories, role specifications, and compensation details accurately. Automated scraping, unsolicited bulk outreach, or abusive behavior is strictly prohibited.",
  },
  {
    heading: "3. Intellectual Property",
    body: "All platform interfaces, matching algorithms, editorial assets, and brand marks belong to HireFlow AI. Users retain full rights to their submitted resumes, role briefs, and organizational content.",
  },
  {
    heading: "4. Service Evolution",
    body: "As HireFlow AI evolves through early access and general availability, features and integrations may be refined to improve signal accuracy and platform reliability.",
  },
];

export default function TermsPage() {
  return (
    <main id="main-content" className={styles.legalPage}>
      <div className="container">
        <div className={styles.inner}>
          <Link href={ROUTES.HOME} className={styles.backLink}>
            <ArrowLeft size={16} /> Back to HireFlow AI
          </Link>

          <div className={styles.eyebrow}>
            <span className={styles.dot} />
            PLATFORM TERMS
          </div>

          <h1 className={clsx(styles.title, "font-editorial")}>Terms of Service</h1>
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

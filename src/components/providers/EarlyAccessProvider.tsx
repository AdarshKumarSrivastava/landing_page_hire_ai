"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import clsx from "clsx";
import styles from "@/components/ui/EarlyAccessModal.module.css";

export type EarlyAccessRole = "candidate" | "recruiter";

interface EarlyAccessContextValue {
  openModal: (role?: EarlyAccessRole, context?: string) => void;
  closeModal: () => void;
}

const EarlyAccessContext = createContext<EarlyAccessContextValue | null>(null);

export function useEarlyAccess() {
  const ctx = useContext(EarlyAccessContext);
  if (!ctx) {
    throw new Error("useEarlyAccess must be used within an EarlyAccessProvider");
  }
  return ctx;
}

export default function EarlyAccessProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [role, setRole] = useState<EarlyAccessRole>("candidate");
  const [contextLabel, setContextLabel] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [focusArea, setFocusArea] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const openModal = useCallback((initialRole: EarlyAccessRole = "candidate", context?: string) => {
    setRole(initialRole);
    setContextLabel(context ?? null);
    setError(null);
    setSubmitted(false);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    const timer = window.setTimeout(() => emailInputRef.current?.focus(), 60);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(timer);
    };
  }, [isOpen, closeModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid work or personal email address.");
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <EarlyAccessContext.Provider value={{ openModal, closeModal }}>
      {children}

      {isOpen && (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="early-access-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className={styles.dialog}>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeModal}
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            {submitted ? (
              <div className={styles.successState}>
                <div className={styles.successIcon}>
                  <CheckCircle2 size={28} />
                </div>
                <h2 id="early-access-title" className={clsx(styles.title, "font-editorial")}>
                  You&apos;re in the flow.
                </h2>
                <p className={styles.subtitle}>
                  We&apos;ve reserved your {role === "candidate" ? "candidate profile" : "recruiting team"} priority access for <strong>{email}</strong>. Expect a tailored onboarding link shortly.
                </p>
                <button type="button" className={styles.submitBtn} onClick={closeModal}>
                  Back to HireFlow
                </button>
              </div>
            ) : (
              <>
                <div className={styles.eyebrow}>
                  <span className={styles.dot} />
                  EARLY ACCESS INVITATION
                </div>

                <h2 id="early-access-title" className={clsx(styles.title, "font-editorial")}>
                  {role === "candidate" ? "Unlock curated opportunities." : "Hire with sharper signal."}
                </h2>

                <p className={styles.subtitle}>
                  {role === "candidate"
                    ? "Share your details to receive high-context role matches aligned with your career trajectory."
                    : "Request early access for your hiring team to surface pre-qualified candidates without noise."}
                </p>

                {contextLabel && (
                  <div className={styles.contextTag}>
                    <Sparkles size={14} />
                    {contextLabel}
                  </div>
                )}

                <div className={styles.roleToggle} role="tablist" aria-label="Select account type">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "candidate"}
                    className={clsx(styles.roleBtn, role === "candidate" && styles.roleBtnActive)}
                    onClick={() => setRole("candidate")}
                  >
                    For Candidates
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={role === "recruiter"}
                    className={clsx(styles.roleBtn, role === "recruiter" && styles.roleBtnActive)}
                    onClick={() => setRole("recruiter")}
                  >
                    For Recruiters
                  </button>
                </div>

                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="ea-name" className={styles.label}>
                      {role === "candidate" ? "Full Name" : "Name & Company"}
                    </label>
                    <input
                      id="ea-name"
                      type="text"
                      className={styles.input}
                      placeholder={role === "candidate" ? "Alex Rivera" : "Jordan Lee — Acme AI"}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="ea-email" className={styles.label}>
                      Email Address
                    </label>
                    <input
                      ref={emailInputRef}
                      id="ea-email"
                      type="email"
                      required
                      className={styles.input}
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="ea-focus" className={styles.label}>
                      {role === "candidate" ? "Primary Role / Specialty" : "Team Hiring Focus"}
                    </label>
                    <input
                      id="ea-focus"
                      type="text"
                      className={styles.input}
                      placeholder={
                        role === "candidate"
                          ? "Principal Frontend Engineer, Product Design..."
                          : "AI Engineering, Product Leadership..."
                      }
                      value={focusArea}
                      onChange={(e) => setFocusArea(e.target.value)}
                    />
                  </div>

                  {error && <p className={styles.error} role="alert">{error}</p>}

                  <button type="submit" className={styles.submitBtn}>
                    Request Priority Access
                    <ArrowRight size={18} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </EarlyAccessContext.Provider>
  );
}

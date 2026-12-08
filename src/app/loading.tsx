import styles from "./loading.module.css";

export default function Loading() {
  return (
    <div className={styles.loadingScreen} role="status" aria-live="polite" aria-label="Loading HireFlow AI">
      <div className={styles.brandRow}>
        <span className={styles.signalDot} aria-hidden="true" />
        <span>HireFlow AI</span>
      </div>
      <div className={styles.barTrack} aria-hidden="true">
        <div className={styles.barFill} />
      </div>
    </div>
  );
}

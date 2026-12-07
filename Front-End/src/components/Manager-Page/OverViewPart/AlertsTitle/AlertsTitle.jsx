//AlertsTitle.jsx
//responsible for displaying the alerts title and decoration.

import styles from "./alertsTitle.module.css";

function AlertsTitle({ text }) {
  return (
    <div className={styles.alertsTitle}>
      <span className={styles.marker} />

      <span className={styles.text}>{text}</span>

      <span className={styles.line} />
    </div>
  );
}

export default AlertsTitle;

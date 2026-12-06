//MessagePopup.jsx
//responsible for displaying success and notice messages.
//supports manual and automatic closing.

import styles from "./messagePopup.module.css";
import useMessagePopup from "./useMessagePopup.js";

function MessagePopup({
  message,
  type = "success",
  onClose,
  autoClose = false,
  buttonText = "OK",
}) {
  useMessagePopup(autoClose, onClose);

  return (
    <div className={autoClose ? styles.toastOverlay : styles.overlay}>
      <div className={`${styles.popup} ${styles[type]}`}>
        {/*message icon*/}
        <div className={styles.icon} aria-hidden="true">
          {type === "success" ? (
            <span className={styles.check}>✓</span>
          ) : (
            <span className={styles.exclamation} />
          )}
        </div>

        {/*message title*/}
        <h2 className={styles.title}>
          {type === "success" ? "SUCCESS" : "NOTICE"}
        </h2>

        {/*message content*/}
        <p
          className={styles.message}
          role={type === "success" ? "status" : "alert"}
        >
          {message}
        </p>

        {/*manual closing button*/}
        {!autoClose && (
          <button type="button" className={styles.button} onClick={onClose}>
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
}

export default MessagePopup;

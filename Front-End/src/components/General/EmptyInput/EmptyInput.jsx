//EmptyInput.jsx
//responsible for displaying an input field without a label.
//also displays validation errors.

import styles from "./emptyInput.module.css";

function EmptyInput({ value, onChange, onBlur, onFocus, error, maxLength }) {
  return (
    <div className={styles.inputWrapper}>
      <input
        className={`${styles.input} ${error ? styles.inputError : ""}`}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
      />

      <div className={styles.errorArea}>
        {error && <span className={styles.errorText}>{error}</span>}
      </div>
    </div>
  );
}

export default EmptyInput;

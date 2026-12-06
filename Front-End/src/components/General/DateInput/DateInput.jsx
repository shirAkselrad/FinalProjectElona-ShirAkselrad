//DateInput.jsx
//responsible for displaying a date input field.
//also displays validation errors.

import styles from "./dateInput.module.css";
import InputLabel from "../InputLabel/InputLabel.jsx";

function DateInput({ label, value, onChange, min, error }) {
  return (
    <div className={styles.container}>
      <InputLabel text={label} />

      <input
        className={styles.dateInput}
        type="date"
        value={value}
        onChange={onChange}
        min={min}
        aria-label={label}
        aria-invalid={Boolean(error)}
      />

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default DateInput;

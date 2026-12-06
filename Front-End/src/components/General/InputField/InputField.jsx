//InputField.jsx
//responsible for displaying a general input field.
//supports validation errors, input restrictions and suffix text.

import styles from "./inputField.module.css";
import { useId } from "react";

function InputField({
  label,
  placeholder,
  type = "text",
  onChange,
  onBlur,
  onFocus,
  inputMode,
  error,
  maxLength,
  step,
  min,
  max,
  value,
  disabled = false,
  readOnly = false,
  suffix,
}) {
  const inputId = useId();
  const errorId = `${inputId}-error`;

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>

      <div className={styles.inputWrapper}>
        <div className={styles.inputContent}>
          <input
            id={inputId}
            value={value}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            inputMode={inputMode}
            disabled={disabled}
            readOnly={readOnly}
            className={`${styles.input} ${error ? styles.inputError : ""}`}
            type={type}
            placeholder={placeholder}
            maxLength={maxLength}
            step={step}
            min={min}
            max={max}
            aria-label={!label ? placeholder : undefined}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />

          {suffix && <span className={styles.suffix}>{suffix}</span>}
        </div>
      </div>

      {error && (
        <span id={errorId} className={styles.errorText}>
          {error}
        </span>
      )}
    </div>
  );
}

export default InputField;

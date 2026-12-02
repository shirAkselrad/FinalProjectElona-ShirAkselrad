import { useRef, useState, useEffect } from "react";
import styles from "./recoveryCodeInput.module.css";
import RecoveryCodeBox from "../RecoveryCodeBox/RecoveryCodeBox.jsx";

function RecoveryCodeInput({ value, onChange, onBlur, error }) {
  const inputRefs = useRef([]);

  const [digits, setDigits] = useState(() =>
    Array.from({ length: 6 }, (_, index) => value[index] || ""),
  );

  //resetting the code when the parent resets its value
  useEffect(() => {
    setDigits((prev) => {
      if (prev.join("") === value) return prev;

      return Array.from({ length: 6 }, (_, index) => value[index] || "");
    });

    //returning the focus to the first box when the code is empty
    if (value === "") inputRefs.current[0]?.focus();
  }, [value]);

  //moving the focus to a specific box
  function focusBox(index) {
    if (index >= 0 && index < 6) {
      inputRefs.current[index]?.focus();
      inputRefs.current[index]?.select();
    }
  }

  //updating the verification code
  function updateDigits(updatedDigits) {
    setDigits(updatedDigits);
    onChange(updatedDigits.join(""));
  }

  //changing a specific digit
  function handleChange(e, index) {
    const digit = e.target.value.replace(/\D/g, "").slice(-1);

    const updatedDigits = [...digits];
    updatedDigits[index] = digit;

    updateDigits(updatedDigits);

    //moving to the next box after entering a digit
    if (digit && index < 5) {
      focusBox(index + 1);
    }
  }

  //handling keyboard actions
  function handleKeyDown(e, index) {
    if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();

      const updatedDigits = [...digits];

      if (digits[index]) {
        updatedDigits[index] = "";
        updateDigits(updatedDigits);
      } else if (e.key === "Backspace" && index > 0) {
        updatedDigits[index - 1] = "";
        updateDigits(updatedDigits);
        focusBox(index - 1);
      }
    }

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusBox(index - 1);
    }

    if (e.key === "ArrowRight") {
      e.preventDefault();
      focusBox(index + 1);
    }
  }

  //pasting a verification code
  function handlePaste(e, index) {
    e.preventDefault();

    const pastedCode = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedCode) return;

    const updatedDigits =
      pastedCode.length === 6 ? Array(6).fill("") : [...digits];

    const startIndex = pastedCode.length === 6 ? 0 : index;

    pastedCode.split("").forEach((digit, i) => {
      if (startIndex + i < 6) {
        updatedDigits[startIndex + i] = digit;
      }
    });

    updateDigits(updatedDigits);

    focusBox(Math.min(startIndex + pastedCode.length, 5));
  }

  //checking blur only when leaving the entire code container
  function handleBlur(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      onBlur?.(e);
    }
  }

  return (
    <div className={styles.container}>
      <label className={styles.label}>VERIFICATION CODE</label>

      <div className={styles.codeContainer} onBlur={handleBlur}>
        {digits.map((digit, index) => (
          <RecoveryCodeBox
            key={index}
            index={index}
            value={digit}
            inputRef={(element) => {
              inputRefs.current[index] = element;
            }}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={(e) => handlePaste(e, index)}
            error={error}
          />
        ))}
      </div>

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default RecoveryCodeInput;

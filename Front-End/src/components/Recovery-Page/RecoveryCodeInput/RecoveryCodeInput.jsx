//RecoveryCodeInput.jsx
//responsible for managing the six-digit verification code input.
//handles digit changes, keyboard navigation, paste events and input focus.

import { useRef, useState, useEffect } from "react";
import styles from "./recoveryCodeInput.module.css";
import RecoveryCodeBox from "../RecoveryCodeBox/RecoveryCodeBox.jsx";
import { handleKeyDown, handlePaste } from "./recoveryCodeInput.js";

//managing the verification code input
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
            onKeyDown={(e) =>
              handleKeyDown(e, index, digits, updateDigits, focusBox)
            }
            onPaste={(e) =>
              handlePaste(e, index, digits, updateDigits, focusBox)
            }
            error={error}
          />
        ))}
      </div>

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default RecoveryCodeInput;

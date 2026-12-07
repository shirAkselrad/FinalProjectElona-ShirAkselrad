//recoveryCodeInput.js
//responsible for handling verification code keyboard and paste events.
//handles digit deletion, keyboard navigation and pasted code processing.

//handling Backspace and Delete keys
function handleDelete(e, index, digits, updateDigits, focusBox) {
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

//handling keyboard actions
export function handleKeyDown(e, index, digits, updateDigits, focusBox) {
  if (e.key === "Backspace" || e.key === "Delete") {
    handleDelete(e, index, digits, updateDigits, focusBox);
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

//preparing the updated digits after pasting a verification code
function getPastedDigits(pastedCode, digits, startIndex) {
  const updatedDigits =
    pastedCode.length === 6 ? Array(6).fill("") : [...digits];

  pastedCode.split("").forEach((digit, i) => {
    if (startIndex + i < 6) {
      updatedDigits[startIndex + i] = digit;
    }
  });

  return updatedDigits;
}

//pasting a verification code
export function handlePaste(e, index, digits, updateDigits, focusBox) {
  e.preventDefault();

  const pastedCode = e.clipboardData
    .getData("text")
    .replace(/\D/g, "")
    .slice(0, 6);

  if (!pastedCode) return;

  const startIndex = pastedCode.length === 6 ? 0 : index;
  const updatedDigits = getPastedDigits(pastedCode, digits, startIndex);

  updateDigits(updatedDigits);

  focusBox(Math.min(startIndex + pastedCode.length, 5));
}

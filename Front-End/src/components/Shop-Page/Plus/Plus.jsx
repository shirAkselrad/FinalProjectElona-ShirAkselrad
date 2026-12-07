//Plus.jsx
//responsible for displaying a reusable plus or minus button.
//supports click events and a disabled state.

import styles from "./plus.module.css";

//displaying the plus or minus button
function Plus({ type = "plus", onClick, disabled = false }) {
  return (
    <button
      type="button"
      className={styles.plusBtn}
      onClick={onClick}
      disabled={disabled}
    >
      {type === "plus" ? "+" : "-"}
    </button>
  );
}

export default Plus;

//Star.jsx
//responsible for displaying an individual rating star.
//supports interactive rating and read-only display modes.

import styles from "./star.module.css";

//displaying an individual rating star
function Star({ value, filled, onClick, readOnly = false }) {
  return (
    <button
      type="button"
      className={styles.star}
      onClick={() => {
        if (!readOnly) onClick(value);
      }}
      disabled={readOnly}
      aria-label={`Rate ${value} stars`}
      aria-pressed={filled}
    >
      {filled ? "★" : "☆"}
    </button>
  );
}
export default Star;

//ColorCheckBox.jsx
//responsible for displaying a color checkbox.
//displays a check mark when the color is selected.

import styles from "./colorCheckBox.module.css";

function ColorCheckBox({ color, checked, onChange }) {
  return (
    <label
      className={`${styles.colorCheckBox} ${checked ? styles.selected : ""}`}
      title={color.name}
      style={{ backgroundColor: color.hex }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onChange(color.name)}
        aria-label={color.name}
      />

      {checked && (
        <span className={styles.checkMark} aria-hidden="true">
          ✓
        </span>
      )}
    </label>
  );
}

export default ColorCheckBox;

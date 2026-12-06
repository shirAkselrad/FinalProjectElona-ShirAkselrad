//ColorsCheckBoxList.jsx
//responsible for displaying the available colors for selection.
//also displays the selected colors and validation errors.

import ColorCheckBox from "../ColorCheckBox/ColorCheckBox.jsx";
import styles from "./colorsCheckBoxList.module.css";

function ColorsCheckBoxList({ colors, selectedColors, onChange, error }) {
  const listClass = `${styles.colorsList} ${
    error ? styles.colorsListError : ""
  }`;

  return (
    <div>
      <div className={listClass}>
        {colors.map((color) => (
          <ColorCheckBox
            key={color.id}
            color={color}
            checked={selectedColors.includes(color.name)}
            onChange={onChange}
          />
        ))}
      </div>

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default ColorsCheckBoxList;

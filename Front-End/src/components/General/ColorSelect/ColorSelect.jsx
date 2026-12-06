//ColorSelect.jsx
//responsible for displaying the color selection dropdown.
//allows the user to select a color from the available colors.

import styles from "./colorSelect.module.css";
import { colors } from "../../../data/colors";
import { useState, useId } from "react";

function ColorSelect({ onChange, value }) {
  const [display, setDisplay] = useState(false);
  const selectId = useId();
  const selectedColor = colors.find((color) => color.name === value);

  //open or close the colors dropdown
  function toggleDropdown() {
    setDisplay((prev) => !prev);
  }

  //update the selected color
  function handleColorSelect(colorName) {
    onChange(colorName);
    setDisplay(false);
  }

  return (
    <div className={styles.colorSelect}>
      <label className={styles.label} htmlFor={selectId}>
        Color
      </label>

      {/*display the selected color*/}
      <button
        id={selectId}
        type="button"
        className={styles.selected}
        onClick={toggleDropdown}
        aria-expanded={display}
      >
        {value === "" ? (
          <span className={styles.placeholder}>Select Color</span>
        ) : (
          <span className={styles.selectedColor}>
            <span
              className={styles.colorSquare}
              style={{ backgroundColor: selectedColor?.hex }}
            />
            <span>{value}</span>
          </span>
        )}

        <span className={styles.arrow} aria-hidden="true">
          ⌄
        </span>
      </button>

      {/*display the available colors*/}
      {display && (
        <div className={styles.dropdown}>
          {colors.map((color) => (
            <button
              key={color.name}
              type="button"
              className={styles.colorOption}
              onClick={() => handleColorSelect(color.name)}
            >
              <span
                className={styles.colorSquare}
                style={{ backgroundColor: color.hex }}
              />

              <span>{color.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ColorSelect;

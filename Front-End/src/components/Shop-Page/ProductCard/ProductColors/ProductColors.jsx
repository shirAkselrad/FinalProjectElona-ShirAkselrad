//ProductColors.jsx
//responsible for displaying the available product colors.
//matches color names with their corresponding HEX values.

import styles from "./productColors.module.css";
import { colors as availableColors } from "../../../../data/colors.js";

//displaying the product colors
function ProductColors({ colors }) {
  return (
    <div className={styles.container}>
      <span className={styles.label}>COLOR</span>

      <div className={styles.colors}>
        {colors.map((color) => (
          <span
            key={color}
            className={styles.color}
            style={{
              backgroundColor:
                availableColors.find((c) => c.name === color)?.hex || color,
            }}
            title={color}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductColors;

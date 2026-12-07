//DescriptionProduct.jsx
//responsible for displaying the product category, name and description.
//adjusts the product name font size according to the available width.

import { useRef, useLayoutEffect } from "react";
import styles from "./descriptionProduct.module.css";
import { adjustFontSize } from "./descriptionProduct.js";

//displaying the product description and adjusting the product name
function DescriptionProduct({ category, name, description }) {
  const nameRef = useRef(null);

  //adjusting the product name when its available width changes
  useLayoutEffect(() => {
    const element = nameRef.current;
    if (!element) return;

    adjustFontSize(element);

    const observer = new ResizeObserver(() => adjustFontSize(element));
    observer.observe(element);

    return () => observer.disconnect();
  }, [name]);

  return (
    <div className={styles.descriptionProduct}>
      <p className={styles.category}>{category}</p>

      <h2 ref={nameRef} className={styles.name}>
        {name}
      </h2>

      <p className={styles.description}>{description}</p>

      <div className={styles.line}></div>
    </div>
  );
}

export default DescriptionProduct;

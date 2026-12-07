//CategoryBtn.jsx
//responsible for displaying a category selection button.
//supports different design variants and active selection states.

import styles from "./category.module.css";

//displaying the category selection button
function CategoryBtn({ text, active = false, onClick, variant = "dark" }) {
  return (
    <button
      className={`${styles.categoryBtn} ${styles[variant]} ${
        active ? styles.active : ""
      }`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default CategoryBtn;

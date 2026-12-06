//InputLabel.jsx
//responsible for displaying an input field label.

import styles from "./inputLabel.module.css";

function InputLabel({ text, htmlFor }) {
  return (
    <label className={styles.label} htmlFor={htmlFor}>
      {text}
    </label>
  );
}

export default InputLabel;

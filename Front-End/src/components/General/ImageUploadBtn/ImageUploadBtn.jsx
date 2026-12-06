//ImageUploadBtn.jsx
//responsible for displaying a file upload button.
//supports single or multiple file selection.

import styles from "./imageUploadBtn.module.css";

function ImageUploadBtn({ text = "ADD IMAGE", onChange, multiple = false }) {
  return (
    <label className={styles.button}>
      {text}

      <input
        className={styles.fileInput}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.mp4,.mov"
        multiple={multiple}
        onChange={onChange}
      />
    </label>
  );
}

export default ImageUploadBtn;

//ImagePreview.jsx
//responsible for displaying an image preview with an optional remove action.

import styles from "./imagePreview.module.css";

function ImagePreview({ src, name, onRemove }) {
  //remove the image using the keyboard
  function handleKeyDown(e) {
    if (onRemove && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onRemove();
    }
  }

  return (
    <div
      className={styles.container}
      onClick={onRemove}
      onKeyDown={onRemove ? handleKeyDown : undefined}
      style={{ cursor: onRemove ? "pointer" : "default" }}
      role={onRemove ? "button" : undefined}
      tabIndex={onRemove ? 0 : undefined}
      aria-label={onRemove ? `Remove ${name}` : undefined}
    >
      <img className={styles.image} src={src} alt={name} draggable={false} />

      {onRemove && (
        <div className={styles.removeOverlay} aria-hidden="true">
          <span>×</span>
        </div>
      )}
    </div>
  );
}

export default ImagePreview;

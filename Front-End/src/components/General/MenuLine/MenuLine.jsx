//MenuLine.jsx
//responsible for displaying a menu item with its icon and active state.

import styles from "./menuLine.module.css";

function MenuLine({ text, icon, active, onClick }) {
  return (
    <button
      type="button"
      className={`${styles.menuLine} ${active ? styles.active : ""}`}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>

      <span>{text}</span>
    </button>
  );
}

export default MenuLine;

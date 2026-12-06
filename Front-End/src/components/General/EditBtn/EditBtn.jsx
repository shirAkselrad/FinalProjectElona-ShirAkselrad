//EditBtn.jsx
//responsible for displaying an edit button and handling its click event.

import styles from "./editBtn.module.css";
import { FiEdit3 } from "react-icons/fi";

function EditBtn({ onClick, className = "" }) {
  return (
    <button
      className={`${styles.edit} ${className}`}
      onClick={onClick}
      type="button"
      aria-label="Edit"
      title="Edit"
    >
      <FiEdit3 aria-hidden="true" />
    </button>
  );
}

export default EditBtn;

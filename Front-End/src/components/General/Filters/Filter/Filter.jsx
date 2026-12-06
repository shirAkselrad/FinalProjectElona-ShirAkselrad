//Filter.jsx
//responsible for displaying a filter with its available options.

import styles from "./filter.module.css";
import { useId } from "react";

function Filter({ title, options, selected, setSelected }) {
  const filterId = useId();

  return (
    <div className={styles.filter}>
      <label htmlFor={filterId}>{title}</label>

      <select
        id={filterId}
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filter;

//GeneralSelection.jsx
//responsible for displaying a selection field with its options.
//supports string options, object options and validation errors.

import styles from "./generalSelection.module.css";

//get the value and label of an option
function getOptionDetails(option) {
  if (typeof option === "string") return { value: option, label: option };

  return { value: option.value, label: option.label };
}

function GeneralSelection({
  value,
  options,
  onChange,
  onBlur,
  error,
  disabled = false,
}) {
  return (
    <div>
      <select
        className={styles.selection}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        disabled={disabled}
        aria-invalid={Boolean(error)}
      >
        {options.length === 0 ? (
          <option value="">None</option>
        ) : (
          options.map((option) => {
            const { value, label } = getOptionDetails(option);

            return (
              <option key={value} value={value}>
                {label}
              </option>
            );
          })
        )}
      </select>

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default GeneralSelection;

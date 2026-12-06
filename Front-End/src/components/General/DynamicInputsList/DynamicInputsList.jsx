//DynamicInputsList.jsx
//responsible for displaying a list of dynamic input fields.
//allows the user to add, update and remove inputs.

import DynamicInputItem from "../DynamicInputItem/DynamicInputItem";
import GeneralBtn from "../GeneralBtn/GeneralBtn";
import styles from "./dynamicInputsList.module.css";
import useDynamicInputsList from "./useDynamicInputsList.js";

function DynamicInputsList({
  values,
  onChange,
  label = "",
  placeholder = "",
  addBtnText = "+ADD",
  maxInputs = Infinity,
}) {
  const { handleAdd, handleChange, handleRemove } = useDynamicInputsList(
    values,
    onChange,
    maxInputs,
  );

  return (
    <div className={styles.container}>
      {/*inputs list header*/}
      <div className={styles.header}>
        {label && <label className={styles.label}>{label}</label>}

        <GeneralBtn
          text={addBtnText}
          onClick={handleAdd}
          type="button"
          className={styles.addBtn}
          disabled={values.length >= maxInputs}
        />
      </div>

      {/*dynamic input fields*/}
      <div className={styles.inputs}>
        {values.map((value, index) => (
          <DynamicInputItem
            key={index}
            value={value}
            onChange={(newValue) => handleChange(index, newValue)}
            onRemove={() => handleRemove(index)}
            placeholder={placeholder}
          />
        ))}
      </div>
    </div>
  );
}

export default DynamicInputsList;

//CategoryTypesList.jsx
//responsible for displaying category types and their input fields.

import styles from "./categoryTypesList.module.css";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import InputField from "../../../General/InputField/InputField";
import Remove from "../../../General/Remove/Remove";
import useCategoryTypesList from "./useCategoryTypesList.js";

//display and manage the category types list
function CategoryTypesList({
  types,
  onChange,
  maxTypes = 15,
  existingTypes = [],
}) {
  const {
    handleAdd,
    handleRemove,
    handleChange,
    handleBlur,
    getNameError,
    getNumberError,
  } = useCategoryTypesList(types, onChange, maxTypes, existingTypes);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <label className={styles.label}>Types</label>

        <GeneralBtn
          text="+ Add Type"
          type="button"
          onClick={handleAdd}
          disabled={types.length >= maxTypes}
          className={styles.addBtn}
        />
      </div>

      <div className={styles.types}>
        {types.map((type, index) => (
          <div className={styles.typeItem} key={index}>
            <div className={styles.typeHeader}>
              <span className={styles.typeTitle}>Type {index + 1}</span>

              {types.length > 1 && (
                <Remove onClick={() => handleRemove(index)} />
              )}
            </div>

            {/*category type name*/}
            <InputField
              label="Type Name"
              placeholder="Enter type name"
              value={type.name}
              onChange={(e) => handleChange(index, "name", e.target.value)}
              onBlur={() => handleBlur(index, "name")}
              error={getNameError(index)}
            />

            {/*category type sales settings*/}
            <div className={styles.row}>
              <InputField
                label="Minimum Sales"
                placeholder="Enter minimum sales"
                type="number"
                value={type.min_sales}
                onChange={(e) =>
                  handleChange(index, "min_sales", e.target.value)
                }
                onBlur={() => handleBlur(index, "min_sales")}
                error={getNumberError(index, "min_sales")}
              />

              <InputField
                label="Check After (Days)"
                placeholder="Enter number of days"
                type="number"
                value={type.sales_check_days}
                onChange={(e) =>
                  handleChange(index, "sales_check_days", e.target.value)
                }
                onBlur={() => handleBlur(index, "sales_check_days")}
                error={getNumberError(index, "sales_check_days")}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryTypesList;

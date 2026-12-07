//CategoryTypesList.jsx
//responsible for displaying category types and their input fields.

import styles from "./categoryTypesList.module.css";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import InputField from "../../../General/InputField/InputField";
import Remove from "../../../General/Remove/Remove";
import useCategoryTypesList from "./useCategoryTypesList.js";

//display a single category type
function renderCategoryType(type, index, canRemove, actions) {
  return (
    <div className={styles.typeItem} key={index}>
      <div className={styles.typeHeader}>
        <span className={styles.typeTitle}>Type {index + 1}</span>

        {canRemove && <Remove onClick={() => actions.handleRemove(index)} />}
      </div>

      {/*category type name*/}
      <InputField
        label="Type Name"
        placeholder="Enter type name"
        value={type.name}
        onChange={(e) => actions.handleChange(index, "name", e.target.value)}
        onBlur={() => actions.handleBlur(index, "name")}
        error={actions.getNameError(index)}
      />

      {/*category type sales settings*/}
      <div className={styles.row}>
        <InputField
          label="Minimum Sales"
          placeholder="Enter minimum sales"
          type="number"
          value={type.min_sales}
          onChange={(e) =>
            actions.handleChange(index, "min_sales", e.target.value)
          }
          onBlur={() => actions.handleBlur(index, "min_sales")}
          error={actions.getNumberError(index, "min_sales")}
        />

        <InputField
          label="Check After (Days)"
          placeholder="Enter number of days"
          type="number"
          value={type.sales_check_days}
          onChange={(e) =>
            actions.handleChange(index, "sales_check_days", e.target.value)
          }
          onBlur={() => actions.handleBlur(index, "sales_check_days")}
          error={actions.getNumberError(index, "sales_check_days")}
        />
      </div>
    </div>
  );
}

function CategoryTypesList({
  types,
  onChange,
  maxTypes = 15,
  existingTypes = [],
}) {
  const actions = useCategoryTypesList(
    types,
    onChange,
    maxTypes,
    existingTypes,
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <label className={styles.label}>Types</label>

        <GeneralBtn
          text="+ Add Type"
          type="button"
          onClick={actions.handleAdd}
          disabled={types.length >= maxTypes}
          className={styles.addBtn}
        />
      </div>

      <div className={styles.types}>
        {types.map((type, index) =>
          renderCategoryType(type, index, types.length > 1, actions),
        )}
      </div>
    </div>
  );
}

export default CategoryTypesList;

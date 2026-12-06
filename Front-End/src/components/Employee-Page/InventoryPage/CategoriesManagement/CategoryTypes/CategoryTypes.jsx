//CategoryTypes.jsx
//responsible for displaying the category types and their statuses.
//allows the manager to change statuses and add new types.

import styles from "./categoryTypes.module.css";
import AddCategoryTypeRow from "../AddCategoryTypeRow/AddCategoryTypeRow";
import { changeCategoryTypeStatus } from "./categoryTypes.js";

function CategoryTypes({
  types = [],
  isAddingType = false,
  isManager = false,
  categoryId,
  onCancel,
  onSaved,
  onRefreshCategories,
}) {
  //change the selected type status
  function handleStatusChange(type) {
    return changeCategoryTypeStatus(type, onRefreshCategories);
  }

  //display the status according to the user role
  const StatusTag = isManager ? "button" : "span";

  return (
    <div className={styles.container}>
      <div className={styles.typesTable}>
        {/*table headings*/}
        <div className={styles.header}>
          <span>Type Name</span>
          <span>Minimum Sales</span>
          <span>Check After (Days)</span>
          <span>Status</span>
        </div>

        {/*display the existing category types*/}
        {types.map((type) => (
          <div className={styles.row} key={type.type_id}>
            <span>{type.name}</span>
            <span>{type.min_sales}</span>
            <span>{type.sales_check_days}</span>

            <StatusTag
              className={`${styles.statusBtn} ${
                type.status === "Active" ? styles.active : styles.inactive
              }`}
              {...(isManager
                ? { type: "button", onClick: () => handleStatusChange(type) }
                : {})}
            >
              {type.status}
            </StatusTag>
          </div>
        ))}

        {/*display the add category type form*/}
        {isManager && isAddingType && (
          <AddCategoryTypeRow
            categoryId={categoryId}
            existingTypes={types}
            onCancel={onCancel}
            onSaved={onSaved}
          />
        )}
      </div>
    </div>
  );
}

export default CategoryTypes;

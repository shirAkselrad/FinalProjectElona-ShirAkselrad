//CategoryRow.jsx
//responsible for displaying the category and its types.
//displays the available actions according to the user role.

import styles from "./categoryRow.module.css";
import { FiChevronDown, FiChevronRight, FiPlus } from "react-icons/fi";
import CategoryTypes from "../CategoryTypes/CategoryTypes.jsx";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn.jsx";
import useCategoryRow from "./useCategoryRow.js";

function CategoryRow({ category, isManager = false, onRefreshCategories }) {
  const {
    isOpen,
    isAddingType,
    toggleOpen,
    openAddType,
    cancelAddType,
    handleSaved,
    handleStatusChange,
  } = useCategoryRow(category, onRefreshCategories);

  const typesCount = category.types.length;

  const statusClass = `${styles.statusBtn} ${
    category.status === "Active" ? styles.active : styles.inactive
  }`;

  return (
    <div className={styles.container}>
      <div className={`${styles.row} ${!isManager ? styles.employee : ""}`}>
        {/*category name and expand button*/}
        <div className={styles.category} onClick={toggleOpen}>
          {isOpen ? <FiChevronDown /> : <FiChevronRight />}
          <span>{category.name}</span>
        </div>

        {/*number of category types*/}
        <span className={styles.typesCount}>
          {typesCount} {typesCount === 1 ? "Type" : "Types"}
        </span>

        {/*available actions according to the user role*/}
        <div className={styles.actions}>
          {isManager ? (
            <div className={styles.managerActions}>
              <GeneralBtn
                text={category.status}
                type="button"
                className={statusClass}
                onClick={handleStatusChange}
              />

              <GeneralBtn
                text={<FiPlus />}
                type="button"
                disabled={typesCount >= 15}
                className={styles.actionBtn}
                onClick={openAddType}
              />
            </div>
          ) : (
            <span className={statusClass}>{category.status}</span>
          )}
        </div>
      </div>

      {/*display the category types*/}
      {isOpen && (
        <CategoryTypes
          types={category.types}
          isAddingType={isManager && isAddingType}
          isManager={isManager}
          categoryId={category.category_id}
          onCancel={cancelAddType}
          onSaved={handleSaved}
          onRefreshCategories={onRefreshCategories}
        />
      )}
    </div>
  );
}

export default CategoryRow;

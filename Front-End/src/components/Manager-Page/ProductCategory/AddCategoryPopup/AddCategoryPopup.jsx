//AddCategoryPopup.jsx
//responsible for displaying the add category form.
//displays validation messages and allows adding category types.

import styles from "./addCategoryPopup.module.css";
import Remove from "../../../General/Remove/Remove";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import InputField from "../../../General/InputField/InputField";
import CategoryTypesList from "../CategoryTypesList/CategoryTypesList";
import MessagePopup from "../../../General/MessagePopup/MessagePopup";
import useAddCategoryPopup from "./useAddCategoryPopup.js";

//display the add category popup
function AddCategoryPopup({ categories, onClose, onRefreshCategories }) {
  const {
    name,
    types,
    setTypes,
    categoryError,
    isFormValid,
    messagePopup,
    handleNameChange,
    handleNameBlur,
    handleSave,
    handleCloseMessage,
  } = useAddCategoryPopup(categories, onClose, onRefreshCategories);

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <div className={styles.closeBtn}>
          <Remove onClick={onClose} />
        </div>

        <h2 className={styles.title}>Add Category</h2>

        <div className={styles.content}>
          <InputField
            label="Category Name"
            placeholder="Enter category name"
            value={name}
            onChange={handleNameChange}
            onBlur={handleNameBlur}
            error={categoryError}
          />

          <CategoryTypesList types={types} onChange={setTypes} maxTypes={15} />
        </div>

        <div className={styles.footer}>
          <GeneralBtn
            text="SAVE"
            type="button"
            className={styles.saveBtn}
            disabled={!isFormValid}
            onClick={handleSave}
          />
        </div>
      </div>

      {messagePopup.show && (
        <MessagePopup
          message={messagePopup.message}
          type={messagePopup.type}
          onClose={handleCloseMessage}
        />
      )}
    </div>
  );
}

export default AddCategoryPopup;

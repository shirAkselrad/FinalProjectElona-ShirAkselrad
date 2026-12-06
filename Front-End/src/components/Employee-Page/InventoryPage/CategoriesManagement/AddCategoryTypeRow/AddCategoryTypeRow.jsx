//AddCategoryTypeRow.jsx
//responsible for displaying the add category type form.

import styles from "./addCategoryTypeRow.module.css";
import GeneralBtn from "../../../../General/GeneralBtn/GeneralBtn.jsx";
import MessagePopup from "../../../../General/MessagePopup/MessagePopup";
import InputField from "../../../../General/InputField/InputField";
import useAddCategoryTypeRow from "./useAddCategoryTypeRow.js";

function AddCategoryTypeRow({
  categoryId,
  existingTypes = [],
  onCancel,
  onSaved,
}) {
  const {
    type,
    errors,
    isFormValid,
    popup,
    handleInputChange,
    handleSave,
    handleClosePopup,
  } = useAddCategoryTypeRow(categoryId, existingTypes, onSaved);

  return (
    <div className={styles.row}>
      {/*category type details*/}
      <InputField
        placeholder="Type Name"
        value={type.name}
        onChange={(e) => handleInputChange("name", e.target.value)}
        error={type.name !== "" ? errors.name : ""}
        maxLength={50}
      />

      <InputField
        placeholder="Min Sales"
        type="number"
        min={1}
        step={1}
        value={type.min_sales}
        onChange={(e) => handleInputChange("min_sales", e.target.value)}
        error={type.min_sales !== "" ? errors.min_sales : ""}
      />

      <InputField
        placeholder="Check Days"
        type="number"
        min={1}
        step={1}
        value={type.sales_check_days}
        onChange={(e) => handleInputChange("sales_check_days", e.target.value)}
        error={type.sales_check_days !== "" ? errors.sales_check_days : ""}
      />

      {/*save and cancel buttons*/}
      <div className={styles.actions}>
        <GeneralBtn
          text="SAVE"
          type="button"
          onClick={handleSave}
          disabled={!isFormValid}
        />

        <GeneralBtn
          text="CANCEL"
          type="button"
          onClick={onCancel}
          className={styles.cancelBtn}
        />
      </div>

      {/*display the operation result*/}
      {popup.show && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          autoClose={popup.type === "success"}
          onClose={handleClosePopup}
        />
      )}
    </div>
  );
}

export default AddCategoryTypeRow;

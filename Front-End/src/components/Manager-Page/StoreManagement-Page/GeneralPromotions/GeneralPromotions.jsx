// GeneralPromotions.jsx
// Displays the general promotion form and its available actions.
// Shows current, upcoming, and historical store-wide promotions.

import styles from "./generalPromotions.module.css";

import useGeneralPromotions from "./useGeneralPromotions.js";

import InputField from "../../../General/InputField/InputField";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import GeneralPromotionsTable from "../GeneralPromotionsTable/GeneralPromotionsTable.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";
import DateTimePicker from "../../../General/DateTimePicker/DateTimePicker.jsx";

// Displays the promotion page heading and edit title
function PromotionHeader({ editingPromotionId }) {
  return (
    <>
      <div className={styles.header}>
        <h2>General Promotions</h2>
        <p>Create and manage store-wide promotions.</p>
      </div>
      {editingPromotionId !== null && (
        <h3 className={styles.editTitle}>Edit Promotion</h3>
      )}
    </>
  );
}

// Displays the promotion name input
function PromotionNameField({ promotion, errors, handleChange }) {
  return (
    <InputField
      label="Promotion Name"
      placeholder="Enter promotion name"
      value={promotion.name}
      error={errors.name}
      onChange={(e) => handleChange("name", e.target.value)}
    />
  );
}

// Displays the promotion discount input
function PromotionDiscountField({ promotion, errors, handleChange }) {
  return (
    <InputField
      label="Discount Percentage (%)"
      type="number"
      min="1"
      max="100"
      step="1"
      value={promotion.discount_percentage}
      error={errors.discount_percentage}
      onChange={(e) => handleChange("discount_percentage", e.target.value)}
    />
  );
}

// Displays the minimum order price input
function PromotionMinOrderPriceField({ promotion, errors, handleChange }) {
  return (
    <InputField
      label="Minimum Order Price (₪)"
      type="number"
      min="0"
      step="0.01"
      value={promotion.min_order_price}
      error={errors.min_order_price}
      onChange={(e) => handleChange("min_order_price", e.target.value)}
    />
  );
}

// Displays the promotion start date picker
function PromotionStartDateField({ promotion, errors, handleChange }) {
  return (
    <DateTimePicker
      label="Start Date"
      value={promotion.start_date}
      dateOnly
      minDate={new Date()}
      maxDate={promotion.end_date || undefined}
      error={errors.start_date}
      onChange={(value) => handleChange("start_date", value)}
    />
  );
}

// Displays the promotion end date picker
function PromotionEndDateField({ promotion, errors, handleChange }) {
  return (
    <DateTimePicker
      label="End Date"
      value={promotion.end_date}
      dateOnly
      minDate={
        promotion.start_date && new Date(promotion.start_date) > new Date()
          ? promotion.start_date
          : new Date()
      }
      error={errors.end_date}
      onChange={(value) => handleChange("end_date", value)}
    />
  );
}

// Displays all promotion form fields
function PromotionFields({ promotion, errors, handleChange }) {
  return (
    <div className={styles.fields}>
      <PromotionNameField {...{ promotion, errors, handleChange }} />
      <PromotionDiscountField {...{ promotion, errors, handleChange }} />
      <PromotionMinOrderPriceField {...{ promotion, errors, handleChange }} />
      <PromotionStartDateField {...{ promotion, errors, handleChange }} />
      <PromotionEndDateField {...{ promotion, errors, handleChange }} />
    </div>
  );
}

// Displays a notice when a promotion can no longer be edited
function PromotionEditNotice({ canEdit }) {
  return (
    !canEdit && (
      <p className={styles.editNotice}>
        This promotion has already started and can no longer be edited.
      </p>
    )
  );
}

// Displays the promotion form action buttons
function PromotionActions({
  editingPromotionId,
  handleSave,
  resetForm,
  isFormValid,
  canEdit,
  isSaving,
}) {
  return (
    <div className={styles.actions}>
      <GeneralBtn
        text={editingPromotionId !== null ? "SAVE CHANGES" : "CREATE PROMOTION"}
        type="button"
        onClick={handleSave}
        disabled={!isFormValid || !canEdit || isSaving}
      />
      {editingPromotionId !== null && (
        <GeneralBtn
          text="CANCEL"
          type="button"
          onClick={resetForm}
          disabled={isSaving}
        />
      )}
    </div>
  );
}

// Displays important promotion management notes
function PromotionNotes() {
  return (
    <div className={styles.promotionNote}>
      <strong>Important Notes:</strong>
      <ul>
        <li>Promotion date ranges cannot overlap.</li>
        <li>
          Promotions start and end automatically according to their dates.
        </li>
        <li>Promotions can only be edited before their start date.</li>
        <li>Active promotions cannot be edited but can be ended early.</li>
        <li>Ended promotions cannot be edited or reactivated.</li>
      </ul>
    </div>
  );
}

// Displays current, upcoming, and historical promotions
function PromotionLists({
  currentPromotions,
  promotionHistory,
  handleEdit,
  handleDeactivate,
}) {
  return (
    <div className={styles.list}>
      <h3>Current & Upcoming Promotions</h3>
      <PromotionNotes />
      <GeneralPromotionsTable
        promotions={currentPromotions}
        onEdit={handleEdit}
        onDeactivate={handleDeactivate}
      />
      <h3>Promotions History</h3>
      <GeneralPromotionsTable promotions={promotionHistory} readOnly={true} />
    </div>
  );
}

// Displays promotion success and error messages
function PromotionFeedback({ popup, setPopup }) {
  return (
    popup && (
      <MessagePopup
        message={popup.message}
        type={popup.type}
        onClose={() => setPopup(null)}
        autoClose={popup.type === "success"}
      />
    )
  );
}

// Displays and manages general promotions
function GeneralPromotions() {
  const promotions = useGeneralPromotions();

  return (
    <div className={styles.container}>
      <PromotionHeader editingPromotionId={promotions.editingPromotionId} />
      <PromotionFields
        promotion={promotions.promotion}
        errors={promotions.errors}
        handleChange={promotions.handleChange}
      />
      <PromotionEditNotice canEdit={promotions.canEdit} />
      <PromotionActions {...promotions} />
      <PromotionLists {...promotions} />
      <PromotionFeedback
        popup={promotions.popup}
        setPopup={promotions.setPopup}
      />
    </div>
  );
}

export default GeneralPromotions;

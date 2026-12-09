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

// Displays and manages general promotions
function GeneralPromotions() {
  const {
    promotion,
    errors,
    popup,
    setPopup,
    editingPromotionId,
    isSaving,
    isFormValid,
    canEdit,
    currentPromotions,
    promotionHistory,
    handleChange,
    handleEdit,
    handleSave,
    handleDeactivate,
    resetForm,
  } = useGeneralPromotions();

  return (
    <div className={styles.container}>
      {/* Page header */}
      <div className={styles.header}>
        <h2>General Promotions</h2>
        <p>Create and manage store-wide promotions.</p>
      </div>

      {/* Edit promotion title */}
      {editingPromotionId !== null && (
        <h3 className={styles.editTitle}>Edit Promotion</h3>
      )}

      {/* Promotion form fields */}
      <div className={styles.fields}>
        <InputField
          label="Promotion Name"
          placeholder="Enter promotion name"
          value={promotion.name}
          error={errors.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />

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

        <InputField
          label="Minimum Order Price (₪)"
          type="number"
          min="0"
          step="0.01"
          value={promotion.min_order_price}
          error={errors.min_order_price}
          onChange={(e) => handleChange("min_order_price", e.target.value)}
        />

        <DateTimePicker
          label="Start Date & Time"
          value={promotion.start_date}
          dateOnly={false}
          minDate={new Date()}
          maxDate={promotion.end_date || undefined}
          error={errors.start_date}
          onChange={(value) => handleChange("start_date", value)}
        />

        <DateTimePicker
          label="End Date & Time"
          value={promotion.end_date}
          dateOnly={false}
          minDate={
            promotion.start_date && new Date(promotion.start_date) > new Date()
              ? promotion.start_date
              : new Date()
          }
          error={errors.end_date}
          onChange={(value) => handleChange("end_date", value)}
        />
      </div>

      {/* Edit restriction notice */}
      {!canEdit && (
        <p className={styles.editNotice}>
          This promotion has already started and can no longer be edited.
        </p>
      )}

      {/* Promotion action buttons */}
      <div className={styles.actions}>
        <GeneralBtn
          text={
            editingPromotionId !== null ? "SAVE CHANGES" : "CREATE PROMOTION"
          }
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

      {/* Existing promotions */}
      <div className={styles.list}>
        <h3>Current & Upcoming Promotions</h3>

        {/* Important promotion notes */}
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

        {/* Current and upcoming promotions table */}
        <GeneralPromotionsTable
          promotions={currentPromotions}
          onEdit={handleEdit}
          onDeactivate={handleDeactivate}
        />

        {/* Historical promotions table */}
        <h3>Promotions History</h3>

        <GeneralPromotionsTable promotions={promotionHistory} readOnly={true} />
      </div>

      {/* Success and error messages */}
      {popup && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup(null)}
          autoClose={popup.type === "success"}
        />
      )}
    </div>
  );
}

export default GeneralPromotions;

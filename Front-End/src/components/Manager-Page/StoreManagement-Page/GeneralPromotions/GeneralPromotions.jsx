import { useState, useEffect } from "react";
import styles from "./generalPromotions.module.css";
import InputField from "../../../General/InputField/InputField";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import {
  emptyPromotion,
  validatePromotion,
  formatPromotionName,
} from "./generalPromotions.js";
import GeneralPromotionsTable from "../GeneralPromotionsTable/GeneralPromotionsTable.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";
import DateTimePicker from "../../../General/DateTimePicker/DateTimePicker.jsx";

function GeneralPromotions() {
  const [promotion, setPromotion] = useState({ ...emptyPromotion });
  const [promotions, setPromotions] = useState([]);
  const [errors, setErrors] = useState({});
  const [popup, setPopup] = useState(null);
  const [editingPromotionId, setEditingPromotionId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  //getting all the promotions
  const getPromotions = async (silent = false) => {
    try {
      const response = await fetch("/api/manager/getGeneralPromotions", {
        method: "GET",
      });

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();

      if (!data.success) throw new Error("Couldn't load promotions");

      setPromotions(data.promotions);
      return true;
    } catch (error) {
      console.error("Error getting promotions:", error);

      if (!silent)
        setPopup({
          type: "error",
          message: "Couldn't load promotions.",
        });

      return false;
    }
  };

  useEffect(() => {
    getPromotions();

    //refreshing promotion statuses
    const interval = setInterval(() => {
      getPromotions(true);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  //updating form values
  const handleChange = (field, value) => {
    setPromotion((prev) => ({
      ...prev,
      [field]: field === "name" ? formatPromotionName(value) : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  //converting dates for the date picker
  const formatDate = (value) => {
    const date = new Date(value);

    const localDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000,
    );

    return localDate.toISOString().slice(0, 16);
  };

  //loading a scheduled promotion into the form
  const handleEdit = (item) => {
    if (item.status !== "Scheduled") return;

    setEditingPromotionId(item.promotion_id);

    setPromotion({
      name: item.name,
      discount_percentage: item.discount_percentage,
      min_order_price: item.min_order_price,
      start_date: formatDate(item.start_date),
      end_date: formatDate(item.end_date),
    });

    setErrors({});
  };

  //resetting the promotion form
  const resetForm = () => {
    setEditingPromotionId(null);
    setPromotion({ ...emptyPromotion });
    setErrors({});
  };

  //excluding the edited promotion from validation
  const otherPromotions = promotions.filter(
    (item) => item.promotion_id !== editingPromotionId,
  );

  //creating or editing a promotion
  const handleSave = async () => {
    const validationErrors = validatePromotion(promotion, otherPromotions);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSaving(true);

    const isEditing = editingPromotionId !== null;

    try {
      const response = await fetch(
        isEditing
          ? "/api/manager/editPromotion"
          : "/api/manager/createPromotion",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...promotion,
            ...(isEditing && {
              promotion_id: editingPromotionId,
            }),
            start_date: promotion.start_date.replace("T", " "),
            end_date: promotion.end_date.replace("T", " "),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success)
        throw new Error(data.message || "Couldn't save promotion");

      resetForm();

      const refreshed = await getPromotions();
      if (!refreshed) return;

      setPopup({
        type: "success",
        message: isEditing
          ? "Promotion updated successfully!"
          : "Promotion created successfully!",
      });
    } catch (error) {
      console.error("Error saving promotion:", error);

      setPopup({
        type: "error",
        message: error.message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  //manually deactivating an active promotion
  const handleDeactivate = async (promotion_id) => {
    try {
      const response = await fetch("/api/manager/deactivatePromotion", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ promotion_id }),
      });

      const data = await response.json();

      if (!response.ok || !data.success)
        throw new Error(data.message || "Couldn't deactivate promotion");

      const refreshed = await getPromotions();
      if (!refreshed) return;

      setPopup({
        type: "success",
        message: "Promotion ended successfully!",
      });
    } catch (error) {
      console.error("Error deactivating promotion:", error);

      setPopup({
        type: "error",
        message: error.message,
      });
    }
  };

  //checking form validation
  const isFormValid =
    Object.keys(validatePromotion(promotion, otherPromotions)).length === 0;

  //checking if the edited promotion is still scheduled
  const canEdit =
    editingPromotionId === null ||
    promotions.some(
      (item) =>
        item.promotion_id === editingPromotionId && item.status === "Scheduled",
    );

  //current and upcoming promotions
  const currentPromotions = promotions.filter(
    (item) => item.status === "Active" || item.status === "Scheduled",
  );

  //expired promotions
  const promotionHistory = promotions.filter((item) => item.status === "Ended");

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>General Promotions</h2>
        <p>Create and manage store-wide promotions.</p>

        {editingPromotionId !== null && <h3>Edit Promotion</h3>}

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
            error={errors.discount_percentage}
            value={promotion.discount_percentage}
            onChange={(e) =>
              handleChange("discount_percentage", e.target.value)
            }
          />

          <InputField
            label="Minimum Order Price (₪)"
            type="number"
            step="0.01"
            min="0"
            error={errors.min_order_price}
            value={promotion.min_order_price}
            onChange={(e) => handleChange("min_order_price", e.target.value)}
          />

          <DateTimePicker
            label="Start Date"
            value={promotion.start_date}
            onChange={(value) => handleChange("start_date", value)}
            minDate={new Date()}
            maxDate={promotion.end_date || undefined}
            error={errors.start_date}
          />

          <DateTimePicker
            label="End Date"
            value={promotion.end_date}
            onChange={(value) => handleChange("end_date", value)}
            minDate={
              promotion.start_date &&
              new Date(promotion.start_date) > new Date()
                ? promotion.start_date
                : new Date()
            }
            error={errors.end_date}
          />
        </div>

        {!canEdit && (
          <p>This promotion has already started and can no longer be edited.</p>
        )}

        <div className={styles.actions}>
          <GeneralBtn
            text={
              editingPromotionId !== null ? "SAVE CHANGES" : "CREATE PROMOTION"
            }
            onClick={handleSave}
            disabled={!isFormValid || !canEdit || isSaving}
          />

          {editingPromotionId !== null && (
            <GeneralBtn text="CANCEL" onClick={resetForm} disabled={isSaving} />
          )}
        </div>

        <div className={styles.list}>
          <h3>Current & Upcoming Promotions</h3>

          <div className={styles.promotionNote}>
            <strong>Important Notes:</strong>
            <ul>
              <li>Promotion date ranges cannot overlap.</li>
              <li>
                Promotions start and end automatically according to their dates.
              </li>
              <li>Promotions can only be edited before their start date.</li>
              <li>
                Active promotions cannot be edited but can be ended early.
              </li>
              <li>Ended promotions cannot be edited or reactivated.</li>
            </ul>
          </div>

          <GeneralPromotionsTable
            promotions={currentPromotions}
            onEdit={handleEdit}
            onDeactivate={handleDeactivate}
          />

          <h3>Promotions History</h3>

          <GeneralPromotionsTable
            promotions={promotionHistory}
            readOnly={true}
          />
        </div>
      </div>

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

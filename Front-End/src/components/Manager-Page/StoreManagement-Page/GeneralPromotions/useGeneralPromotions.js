//useGeneralPromotions.js
//responsible for managing general promotions.
//handles promotion creation, editing, validation and deactivation.

import { useState, useEffect, useCallback } from "react";

import {
  emptyPromotion,
  validatePromotion,
  formatPromotionName,
} from "./generalPromotions.js";

import {
  getGeneralPromotionsReq,
  createPromotionReq,
  editPromotionReq,
  deactivatePromotionReq,
} from "./generalPromotionsReqs.js";

//manage general promotions
function useGeneralPromotions() {
  const [promotion, setPromotion] = useState({ ...emptyPromotion });
  const [promotions, setPromotions] = useState([]);
  const [errors, setErrors] = useState({});
  const [popup, setPopup] = useState(null);
  const [editingPromotionId, setEditingPromotionId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  //getting all promotions
  const getPromotions = useCallback(async (silent = false) => {
    try {
      const data = await getGeneralPromotionsReq();
      setPromotions(data);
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
  }, []);

  //refreshing promotion statuses
  useEffect(() => {
    getPromotions();

    const interval = setInterval(() => {
      getPromotions(true);
    }, 30000);

    return () => clearInterval(interval);
  }, [getPromotions]);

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

  //converting dates and times for the date picker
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

  //saving a new or edited promotion
  const finishSave = async () => {
    const isEditing = editingPromotionId !== null;

    const promotionData = {
      ...promotion,
      ...(isEditing && { promotion_id: editingPromotionId }),
      start_date: promotion.start_date.replace("T", " "),
      end_date: promotion.end_date.replace("T", " "),
    };

    if (isEditing) await editPromotionReq(promotionData);
    else await createPromotionReq(promotionData);

    resetForm();

    if (!(await getPromotions())) return;

    setPopup({
      type: "success",
      message: isEditing
        ? "Promotion updated successfully!"
        : "Promotion created successfully!",
    });
  };

  //handling save errors
  const handleSaveError = (error) => {
    console.error("Error saving promotion:", error);

    setPopup({
      type: "error",
      message: error.message,
    });
  };

  //creating or editing a promotion
  const handleSave = async () => {
    const validationErrors = validatePromotion(promotion, otherPromotions);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSaving(true);

    try {
      await finishSave();
    } catch (error) {
      handleSaveError(error);
    } finally {
      setIsSaving(false);
    }
  };

  //manually deactivating an active promotion
  const handleDeactivate = async (promotion_id) => {
    try {
      await deactivatePromotionReq(promotion_id);

      if (!(await getPromotions())) return;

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

  return {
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
  };
}

export default useGeneralPromotions;

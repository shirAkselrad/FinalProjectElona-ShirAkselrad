//usePromotionAlerts.js
//responsible for getting and activating available promotions.
//also checks promotion dates and manages messages.

import { useEffect, useState } from "react";

//get all general promotions
async function getPromotions(setPromotions) {
  try {
    const response = await fetch("/api/manager/getGeneralPromotions", {
      method: "GET",
    });

    const data = await response.json();

    if (data.success) setPromotions(data.promotions);
  } catch (error) {
    console.error("Error getting promotions: ", error);
  }
}

//send a promotion activation request
async function activatePromotionRequest(promotion_id) {
  const response = await fetch("/api/manager/activatePromotion", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ promotion_id }),
  });

  if (!response.ok) throw new Error("Couldn't activate promotion");
}

//update the promotion statuses
function updatePromotionStatuses(setPromotions, promotion_id) {
  setPromotions((prev) =>
    prev.map((promotion) => ({
      ...promotion,
      status: promotion.promotion_id === promotion_id ? "Active" : "Not Active",
    })),
  );
}

//activate a promotion and display a message
async function activatePromotion(promotion_id, setPromotions, setPopup) {
  try {
    await activatePromotionRequest(promotion_id);
    updatePromotionStatuses(setPromotions, promotion_id);

    setPopup({
      type: "success",
      message: "Promotion activated successfully!",
    });
  } catch (error) {
    console.error("Error activating promotion: ", error);
    setPopup({
      type: "error",
      message: "Promotion was not activated",
    });
  }
}

//check if the current date is within the promotion period
function isPromotionInPeriod(promotion, now) {
  return (
    new Date(promotion.start_date) <= now && new Date(promotion.end_date) > now
  );
}

//find promotions which can be activated
function getPromotionAlerts(promotions) {
  const now = new Date();

  const hasActivePromotion = promotions.some(
    (promotion) =>
      promotion.status === "Active" && isPromotionInPeriod(promotion, now),
  );

  const availablePromotions = hasActivePromotion
    ? []
    : promotions.filter(
        (promotion) =>
          promotion.status === "Not Active" &&
          isPromotionInPeriod(promotion, now),
      );

  return { hasActivePromotion, availablePromotions };
}

//manage the promotion alerts and actions
function usePromotionAlerts() {
  const [popup, setPopup] = useState(null);
  const [promotions, setPromotions] = useState([]);

  useEffect(() => {
    getPromotions(setPromotions);
  }, []);

  const alerts = getPromotionAlerts(promotions);

  const handleActivate = async (promotion_id) => {
    await activatePromotion(promotion_id, setPromotions, setPopup);
  };

  const closePopup = () => setPopup(null);

  return { popup, ...alerts, handleActivate, closePopup };
}

export default usePromotionAlerts;

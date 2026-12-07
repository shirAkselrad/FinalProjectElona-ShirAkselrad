// generalPromotionsReqs.js
// Handles API requests for general promotion management.
// Sends requests and validates server responses.

// Sends a promotion request and validates the response
async function sendPromotionRequest(url, method, body, fallbackMessage) {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok || !data.success)
    throw new Error(data.message || fallbackMessage);

  return data;
}

// Retrieves all general promotions
export async function getGeneralPromotionsReq() {
  const response = await fetch("/api/manager/getGeneralPromotions", {
    method: "GET",
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  const data = await response.json();

  if (!data.success) throw new Error("Couldn't load promotions");

  return data.promotions;
}

// Creates a new promotion
export const createPromotionReq = (promotion) =>
  sendPromotionRequest(
    "/api/manager/createPromotion",
    "POST",
    promotion,
    "Couldn't create promotion",
  );

// Updates an existing promotion
export const editPromotionReq = (promotion) =>
  sendPromotionRequest(
    "/api/manager/editPromotion",
    "PUT",
    promotion,
    "Couldn't update promotion",
  );

// Deactivates an existing promotion
export const deactivatePromotionReq = (promotion_id) =>
  sendPromotionRequest(
    "/api/manager/deactivatePromotion",
    "PUT",
    { promotion_id },
    "Couldn't deactivate promotion",
  );

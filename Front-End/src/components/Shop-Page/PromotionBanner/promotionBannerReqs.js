//promotionBannerReqs.js
//responsible for retrieving the active promotion from the server.
//updates the promotion state with the received promotion details.

//getting the active promotion from the server
export async function getActivePromotionReq(setPromotion) {
  try {
    const response = await fetch("/api/shop/getActivePromotion", {
      method: "GET",
    });

    if (!response.ok) throw new Error("Couldn't get active promotion");

    const data = await response.json();

    if (data.success) setPromotion(data.promotion);
  } catch (error) {
    console.error("Error getting active promotion: ", error);
  }
}

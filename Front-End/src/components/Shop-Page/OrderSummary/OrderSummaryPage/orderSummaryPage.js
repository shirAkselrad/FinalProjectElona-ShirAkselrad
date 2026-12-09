//orderSummaryPage.js
//responsible for defining the initial order summary values.
//formats the estimated delivery dates received from the server.

//initial order details
export const initialOrder = {
  order_id: null,
  items: [],
  total_items: 0,
  original_total: 0,
  promotions_discount: 0,
  total_after_promotions: 0,
  available_points: 0,
  points_used: 0,
  shipping: 0,
  final_total: 0,
  min_delivery_days: 0,
  max_delivery_days: 0,
  min_delivery_date: null,
  max_delivery_date: null,
};

//formatting the estimated delivery date
export function formatDeliveryDate(value) {
  if (!value) return "-";

  return value.split("-").reverse().join("/");
}

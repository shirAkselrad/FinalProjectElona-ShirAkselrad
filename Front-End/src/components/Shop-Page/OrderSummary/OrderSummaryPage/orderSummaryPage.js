//orderSummaryPage.js
//responsible for defining the initial order summary values.
//calculates estimated delivery dates according to shipping settings.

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
};

//calculating the estimated delivery date according to shipping settings
export function calculateDeliveryDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + Number(days));
  return date.toLocaleDateString("en-GB");
}

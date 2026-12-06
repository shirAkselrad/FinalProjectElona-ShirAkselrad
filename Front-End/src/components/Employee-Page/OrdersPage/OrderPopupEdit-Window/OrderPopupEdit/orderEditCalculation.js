//orderEditCalculations.js
//responsible for calculating the updated order summary.
//also finds the products that were changed.

//get all active order items
function getActiveProducts(products) {
  return products.filter((product) => product.status === "Active");
}

//calculate the total number of items
function calculateTotalItems(products) {
  return products.reduce(
    (count, product) => count + Number(product.quantity),
    0,
  );
}

//calculate the total price according to the given price field
function calculateProductsTotal(products, priceField) {
  return products.reduce(
    (sum, product) =>
      sum + Number(product[priceField]) * Number(product.quantity),
    0,
  );
}

//round a price to two decimal places
function roundPrice(price) {
  return Number(price.toFixed(2));
}

//calculate the price after general promotion
function calculateTotalAfterPromotions(productsTotal, summary) {
  const discountPercentage = Number(summary?.general_discount_percentage || 0);

  const generalDiscount = roundPrice(
    productsTotal * (discountPercentage / 100),
  );

  return roundPrice(productsTotal - generalDiscount);
}

//calculate the amount of points used after editing
function calculatePointsUsed(totalAfterPromotions, summary) {
  const redemptionPercentage = Number(summary?.max_redemption_percentage || 0);

  const maxPoints = roundPrice(
    (totalAfterPromotions * redemptionPercentage) / 100,
  );

  return Math.min(Number(summary?.points_used || 0), maxPoints);
}

//calculate the shipping price
function calculateShipping(totalItems, summary) {
  return totalItems === 0 ? 0 : Number(summary?.shipping || 0);
}

//calculate the updated order totals
function calculateOrderTotals(products, summary) {
  const totalItems = calculateTotalItems(products);
  const originalTotal = calculateProductsTotal(products, "original_price");
  const productsTotal = calculateProductsTotal(products, "sale_price");

  const totalAfterPromotions = calculateTotalAfterPromotions(
    productsTotal,
    summary,
  );

  const pointsUsed = calculatePointsUsed(totalAfterPromotions, summary);
  const shipping = calculateShipping(totalItems, summary);

  return {
    totalItems,
    originalTotal,
    totalAfterPromotions,
    pointsUsed,
    shipping,
  };
}

//calculate the final price after points and shipping
function calculateFinalTotal(totals) {
  return roundPrice(
    Math.max(0, totals.totalAfterPromotions - totals.pointsUsed) +
      totals.shipping,
  );
}

//prepare the updated order summary
function calculateUpdatedSummary(summary, products) {
  if (!summary) return null;

  const totals = calculateOrderTotals(products, summary);

  return {
    ...summary,
    total_items: totals.totalItems,
    original_total: totals.originalTotal,
    promotions_discount: roundPrice(
      totals.originalTotal - totals.totalAfterPromotions,
    ),
    total_after_promotions: totals.totalAfterPromotions,
    points_used: totals.pointsUsed,
    shipping: totals.shipping,
    final_total: calculateFinalTotal(totals),
  };
}
//get the products that were changed
function getChangedProducts(products) {
  return products
    .filter((product) => Number(product.quantity) !== product.original_quantity)
    .map((product) => ({
      order_item_id: product.order_item_id,
      quantity: Number(product.quantity),
    }));
}

//prepare the edited order data
function prepareEditedOrder(orderId, products) {
  return {
    order_id: orderId,
    products: getChangedProducts(products),
  };
}

export { getActiveProducts, calculateUpdatedSummary, prepareEditedOrder };

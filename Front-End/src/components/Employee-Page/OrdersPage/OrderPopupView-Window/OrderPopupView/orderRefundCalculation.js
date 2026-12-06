//orderRefundCalculations.js
//responsible for calculating updated order totals and refund points.
//handles both partial and full order refunds.

//round a value to two decimal places
function round(value) {
  return Number(Number(value).toFixed(2));
}

//get the active order items
function getActiveItems(summary) {
  return summary?.items?.filter((item) => item.status === "Active") || [];
}

//calculate the original price of the active items
function calculateOriginalTotal(activeItems) {
  return round(
    activeItems.reduce(
      (sum, item) => sum + Number(item.original_price) * Number(item.quantity),
      0,
    ),
  );
}

//calculate the total price after the promotions
function calculateAfterPromotions(activeItems, summary) {
  const productsTotal = round(
    activeItems.reduce((sum, item) => sum + Number(item.total_price), 0),
  );

  const discount = Number(summary?.general_discount_percentage || 0);

  return round(productsTotal * (1 - discount / 100));
}

//calculate the amount of points used in the updated order
function calculatePointsUsed(afterPromotions, summary) {
  const originalPointsUsed = Number(summary?.points_used || 0);

  const maxPoints = round(
    (afterPromotions * Number(summary?.max_redemption_percentage || 0)) / 100,
  );

  return Math.min(originalPointsUsed, maxPoints);
}

//calculate the updated shipping price
function calculateShipping(activeItems, summary) {
  return activeItems.length === 0 ? 0 : Number(summary?.shipping || 0);
}

//calculate the updated order totals
function calculateUpdatedTotals(summary, activeItems) {
  const originalTotal = calculateOriginalTotal(activeItems);
  const afterPromotions = calculateAfterPromotions(activeItems, summary);
  const pointsUsed = calculatePointsUsed(afterPromotions, summary);
  const shipping = calculateShipping(activeItems, summary);

  return {
    original_total: originalTotal,
    promotions_discount: round(originalTotal - afterPromotions),
    total_after_promotions: afterPromotions,
    points_used: pointsUsed,
    shipping,
    final_total: round(afterPromotions - pointsUsed + shipping),
  };
}

//prepare the updated order summary
function calculateUpdatedSummary(summary) {
  if (!summary) return null;

  const activeItems = getActiveItems(summary);

  return {
    ...summary,
    ...calculateUpdatedTotals(summary, activeItems),
  };
}

//calculate the earned points after editing the order
function calculateUpdatedEarnedPoints(summary, updatedSummary) {
  const activeItems = getActiveItems(summary);
  const originalEarnedPoints = Number(summary?.points_earned || 0);
  const oldEligible = Math.max(
    0,
    Number(summary?.final_price || 0) - Number(summary?.shipping || 0),
  );
  const newEligible = Math.max(
    0,
    updatedSummary.final_total - updatedSummary.shipping,
  );

  if (activeItems.length === 0) return 0;
  if (oldEligible <= 0) return originalEarnedPoints;

  return Math.min(
    originalEarnedPoints,
    Math.round(originalEarnedPoints * (newEligible / oldEligible)),
  );
}

//calculate the total change in the client's points
function calculateTotalPointsChange(
  refundPoints,
  returnedPoints,
  reversedPoints,
) {
  return round(refundPoints + returnedPoints - reversedPoints);
}

//calculate the points changes after editing the order
function calculateRefundPoints(summary, updatedSummary) {
  if (!summary || !updatedSummary) return null;

  const refundPoints = round(
    Number(summary.final_price) - updatedSummary.final_total,
  );
  const returnedPoints = round(
    Number(summary.points_used || 0) - updatedSummary.points_used,
  );
  const updatedEarnedPoints = calculateUpdatedEarnedPoints(
    summary,
    updatedSummary,
  );
  const reversedEarnedPoints = round(
    Number(summary.points_earned || 0) - updatedEarnedPoints,
  );

  return {
    refundPoints,
    returnedPoints,
    reversedEarnedPoints,
    updatedEarnedPoints,
    totalPointsChange: calculateTotalPointsChange(
      refundPoints,
      returnedPoints,
      reversedEarnedPoints,
    ),
  };
}

//prepare the summary of a fully canceled order
function calculateCanceledSummary(summary) {
  if (!summary) return null;

  return {
    ...summary,
    total_items: 0,
    original_total: 0,
    promotions_discount: 0,
    total_after_promotions: 0,
    points_used: 0,
    shipping: 0,
    final_total: 0,
  };
}

//calculate the points changes after canceling the order
function calculateCanceledRefundPoints(summary) {
  const refundPoints = Number(summary?.final_price || 0);
  const returnedPoints = Number(summary?.points_used || 0);
  const reversedEarnedPoints = Number(summary?.points_earned || 0);

  return {
    refundPoints,
    returnedPoints,
    reversedEarnedPoints,
    totalPointsChange: calculateTotalPointsChange(
      refundPoints,
      returnedPoints,
      reversedEarnedPoints,
    ),
  };
}

export {
  calculateUpdatedSummary,
  calculateRefundPoints,
  calculateCanceledSummary,
  calculateCanceledRefundPoints,
};

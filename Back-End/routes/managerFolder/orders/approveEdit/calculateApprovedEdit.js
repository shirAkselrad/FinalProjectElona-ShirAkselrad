//calculateApprovedEdit.js
//responsible for recalculating the order totals and client points.
//calculates the refund after approving the order changes.

//round a number to two decimal places
const round = (value) => Number(value.toFixed(2));

//calculate the updated products total and quantity
const getOrderTotals = (req) => {
  const productsTotal = req.activeItems.reduce(
    (sum, item) => sum + Number(item.total_price),
    0,
  );

  const totalItems = req.activeItems.reduce(
    (sum, item) => sum + Number(item.quantity),
    0,
  );

  const discount = Number(req.order.general_discount_percentage || 0);
  const newTotal = round(productsTotal * (1 - discount / 100));
  const isFullCancellation = totalItems === 0;

  return { productsTotal, totalItems, newTotal, isFullCancellation };
};

//get the original order values
const getPreviousTotals = (order) => {
  return {
    oldFinalPrice: Number(order.final_price),
    oldPointsUsed: Number(order.points_used),
    oldEarned: Number(order.points_earned),
    shipping: Number(order.shipping),
  };
};

//calculate the updated final price and used points
const getUpdatedPayment = (order, totals, previous) => {
  const { newTotal, isFullCancellation } = totals;
  const { oldPointsUsed, shipping } = previous;

  const maxRedemption = Number(order.max_redemption_percentage || 0);
  const maxPoints = round((newTotal * maxRedemption) / 100);

  const pointsUsed = isFullCancellation
    ? 0
    : Math.min(oldPointsUsed, maxPoints);

  const finalPrice = isFullCancellation
    ? 0
    : round(newTotal - pointsUsed + shipping);

  return { pointsUsed, finalPrice };
};

//recalculate the earned points
const getUpdatedEarned = (previous, finalPrice, isFullCancellation) => {
  const { oldFinalPrice, oldEarned, shipping } = previous;

  const oldEligible = Math.max(0, oldFinalPrice - shipping);
  const newEligible = Math.max(0, finalPrice - shipping);

  return isFullCancellation
    ? 0
    : oldEligible > 0
      ? Math.min(oldEarned, Math.round(oldEarned * (newEligible / oldEligible)))
      : oldEarned;
};

//calculate the refund and the changes in client points
const getPointsChanges = (previous, payment, newEarned) => {
  const refund = round(previous.oldFinalPrice - payment.finalPrice);
  const returnedPoints = round(previous.oldPointsUsed - payment.pointsUsed);
  const earnedToRemove = round(previous.oldEarned - newEarned);

  return { refund, returnedPoints, earnedToRemove };
};

//check if the points calculation is invalid
const hasInvalidPoints = (changes) => {
  return (
    changes.refund < 0 ||
    changes.returnedPoints < 0 ||
    changes.earnedToRemove < 0
  );
};

//calculate all the updated order values
const calculateApprovedEdit = (req) => {
  const totals = getOrderTotals(req);
  const previous = getPreviousTotals(req.order);
  const payment = getUpdatedPayment(req.order, totals, previous);
  const newEarned = getUpdatedEarned(
    previous,
    payment.finalPrice,
    totals.isFullCancellation,
  );
  const changes = getPointsChanges(previous, payment, newEarned);

  if (hasInvalidPoints(changes)) return null;

  const pointsDifference = round(
    changes.refund + changes.returnedPoints - changes.earnedToRemove,
  );

  return { totals, previous, payment, newEarned, changes, pointsDifference };
};

module.exports = calculateApprovedEdit;

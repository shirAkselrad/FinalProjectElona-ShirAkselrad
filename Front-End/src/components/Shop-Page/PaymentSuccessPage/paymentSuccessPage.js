//paymentSuccessPage.js
//responsible for preparing the client's loyalty points data.
//converts the received points values into numbers.

//preparing the loyalty points summary
export function preparePointsData(data) {
  return {
    before: Number(data.points_before),
    used: Number(data.points_used),
    earned: Number(data.points_earned),
    total: Number(data.total_points),
  };
}

//orderReviewReqs.js
//responsible for sending order review requests to the server.
//handles checking existing reviews and submitting new reviews.

//checking whether the order has already been reviewed
export const checkReviewReq = async (order_id) => {
  const response = await fetch(`/api/orderReview/${order_id}`, {
    method: "GET",
  });
  return response;
};

//sending a new order review to the server
export const submitReviewReq = async (order_id, rating, comment) => {
  const response = await fetch("/api/orderReview", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      order_id,
      rating,
      comment,
    }),
  });
  return response;
};

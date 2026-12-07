//customerReviewsPageReqs.js
//responsible for sending customer reviews requests to the server.
//retrieves customer reviews and rating summary data.

//getting all customer reviews from the server
export async function getCustomerReviewsReq() {
  const response = await fetch("/api/shop/customerReviews", {
    method: "GET",
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

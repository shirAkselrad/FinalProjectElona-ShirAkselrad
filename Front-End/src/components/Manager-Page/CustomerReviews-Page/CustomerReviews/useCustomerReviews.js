//useCustomerReviews.js
//responsible for getting customer reviews and calculating their statistics.

import { useState, useEffect } from "react";

//get all customer reviews from the server
async function getReviews(setReviews, setError, setIsLoading) {
  try {
    const response = await fetch("/api/manager/reviews", {
      method: "GET",
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    console.log("Reviews response:", data);
    if (data.success) setReviews(data.reviews);
    else setError(true);
  } catch (error) {
    console.error("Error getting customer reviews: ", error);
    setError(true);
  } finally {
    setIsLoading(false);
  }
}

//calculate the customer reviews statistics
function calculateReviewsStatistics(reviews) {
  const totalReviews = reviews.length;
  const avgRating = totalReviews
    ? (
        reviews.reduce((sum, review) => sum + Number(review.rating), 0) /
        totalReviews
      ).toFixed(1)
    : "0.0";

  const fiveStarReviews = reviews.filter(
    (review) => Number(review.rating) === 5,
  ).length;

  return { totalReviews, avgRating, fiveStarReviews };
}

//manage the customer reviews data
function useCustomerReviews() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getReviews(setReviews, setError, setIsLoading);
  }, []);

  const statistics = calculateReviewsStatistics(reviews);

  return { reviews, isLoading, error, ...statistics };
}

export default useCustomerReviews;

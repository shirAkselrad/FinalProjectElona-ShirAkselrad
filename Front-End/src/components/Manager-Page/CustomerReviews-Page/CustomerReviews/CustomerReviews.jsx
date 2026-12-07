//CustomerReviews.jsx
//responsible for displaying customer reviews and their statistics.

import styles from "./customerReviews.module.css";
import SectionTitle from "../../../Employee-Page/SectionTitle/SectionTitle.jsx";
import ReviewsList from "../ReviewsList/ReviewsList.jsx";
import useCustomerReviews from "./useCustomerReviews.js";

function CustomerReviews() {
  const {
    reviews,
    isLoading,
    error,
    totalReviews,
    avgRating,
    fiveStarReviews,
  } = useCustomerReviews();

  return (
    <div className={styles.customerReviews}>
      <SectionTitle title="Customer Reviews" />

      {/*reviews statistics*/}
      <div className={styles.summary}>
        <div>
          <span>Total Reviews</span>
          <h2>{totalReviews}</h2>
        </div>

        <div>
          <span>Average Rating</span>
          <h2>{avgRating} ★</h2>
        </div>

        <div>
          <span>5-Star Reviews</span>
          <h2>{fiveStarReviews}</h2>
        </div>
      </div>

      {/*customer reviews list*/}
      {isLoading ? (
        <p>Loading reviews...</p>
      ) : error ? (
        <p>Couldn't load customer reviews.</p>
      ) : (
        <ReviewsList reviews={reviews} />
      )}
    </div>
  );
}

export default CustomerReviews;

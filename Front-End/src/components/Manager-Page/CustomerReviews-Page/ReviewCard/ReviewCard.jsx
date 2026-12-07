//ReviewCard.jsx
//responsible for displaying a customer review card.

import styles from "./reviewCard.module.css";
import Stars from "../../../OrderReview-Page/Stars/Stars";

//get the customer's display name
function getCustomerName(review) {
  return (
    [review.first_name, review.last_name].filter(Boolean).join(" ") ||
    review.client_email ||
    "Unknown Customer"
  );
}

//format the review date
function formatReviewDate(date) {
  return new Date(date).toLocaleDateString("en-GB");
}

function ReviewCard({ review }) {
  const customerName = getCustomerName(review);

  return (
    <div className={styles.card}>
      {/*customer name and review date*/}
      <div className={styles.header}>
        <h3>{customerName}</h3>
        <span>{formatReviewDate(review.created_at)}</span>
      </div>

      {/*customer rating*/}
      <div className={styles.rating}>
        <Stars rating={Number(review.rating)} readOnly={true} />
      </div>

      {/*customer comment*/}
      <p className={styles.comment}>{review.comment}</p>

      {/*order details*/}
      <div className={styles.footer}>
        <span>Order #{review.order_id}</span>
        <span>{review.rating}/5</span>
      </div>
    </div>
  );
}

export default ReviewCard;

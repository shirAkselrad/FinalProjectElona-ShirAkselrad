//Stars.jsx
//responsible for displaying the five rating stars.
//supports interactive rating and read-only display modes.

import styles from "./stars.module.css";
import Star from "../Star/Star.jsx";

//displaying the stars according to the current rating
function Stars({ rating, setRating, readOnly = false }) {
  return (
    <div className={styles.stars}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          value={star}
          filled={star <= rating}
          onClick={setRating}
          readOnly={readOnly}
        />
      ))}
    </div>
  );
}

export default Stars;

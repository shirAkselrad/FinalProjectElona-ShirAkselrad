//PromotionBanner.jsx
//responsible for displaying the active general promotion in the shop.
//displays the promotion name, discount and purchase conditions.

import { useEffect, useState } from "react";
import styles from "./promotionBanner.module.css";
import { getActivePromotionReq } from "./promotionBannerReqs.js";

//displaying the active general promotion
function PromotionBanner() {
  const [promotion, setPromotion] = useState(null);

  //loading the active promotion from the server
  useEffect(() => {
    getActivePromotionReq(setPromotion);
  }, []);

  //hiding the banner when there is no active promotion
  if (!promotion) return null;

  return (
    <div className={styles.banner}>
      <div className={styles.promotionBox}>
        <span className={styles.promotionName}>{promotion.name}</span>

        <span className={styles.separator}>✦</span>

        <span className={styles.discount}>
          ENJOY {promotion.discount_percentage}% OFF
        </span>

        {Number(promotion.min_order_price) > 0 && (
          <span className={styles.condition}>
            ON ORDERS OVER {Number(promotion.min_order_price)}₪
          </span>
        )}
      </div>
    </div>
  );
}

export default PromotionBanner;

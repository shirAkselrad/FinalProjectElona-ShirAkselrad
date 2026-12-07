//PromotionAlerts.jsx
//responsible for displaying promotions waiting for activation.

import styles from "./promotionAlerts.module.css";
import MessagePopup from "../../../General/MessagePopup/MessagePopup";
import GeneralPromotionsTable from "../../StoreManagement-Page/GeneralPromotionsTable/GeneralPromotionsTable.jsx";
import usePromotionAlerts from "./usePromotionAlerts.js";

function PromotionAlerts() {
  const {
    popup,
    hasActivePromotion,
    availablePromotions,
    handleActivate,
    closePopup,
  } = usePromotionAlerts();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3 className={styles.title}>PROMOTION ALERTS – READY TO ACTIVATE</h3>
      </div>

      {/*available promotions*/}
      {availablePromotions.length === 0 ? (
        <p className={styles.empty}>
          {hasActivePromotion
            ? "A promotion is currently active."
            : "No promotions waiting for activation."}
        </p>
      ) : (
        <GeneralPromotionsTable
          promotions={availablePromotions}
          onActivate={handleActivate}
          variant="overview"
        />
      )}

      {/*promotion activation message*/}
      {popup && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={closePopup}
          autoClose={popup.type === "success"}
        />
      )}
    </div>
  );
}

export default PromotionAlerts;

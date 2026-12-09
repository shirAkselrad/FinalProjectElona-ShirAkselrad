// GeneralPromotionsRow.jsx
// displays a single promotion in the promotions table.
// formats promotion dates and times, status and available actions.

import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import styles from "./generalPromotionsRow.module.css";

//formatting promotion dates and times
function formatDate(value) {
  const date = new Date(value);

  if (!value || Number.isNaN(date.getTime())) return "-";

  return date.toLocaleString("he-IL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

//displaying a single promotion row
function GeneralPromotionsRow({
  promotion,
  onEdit,
  onDeactivate,
  readOnly = false,
}) {
  const isActive = promotion.status === "Active";
  const isScheduled = promotion.status === "Scheduled";

  const statusClass = isActive
    ? styles.active
    : isScheduled
      ? styles.scheduled
      : styles.inactive;

  return (
    <tr className={styles.row}>
      <td>{promotion.name}</td>

      <td>{promotion.discount_percentage}%</td>

      <td>₪{promotion.min_order_price}</td>

      <td>{formatDate(promotion.start_date)}</td>

      <td>{formatDate(promotion.end_date)}</td>

      <td>
        <span className={`${styles.status} ${statusClass}`}>
          {promotion.status}
        </span>
      </td>

      {!readOnly && (
        <td>
          {isScheduled && (
            <GeneralBtn
              type="button"
              className={styles.actionBtn}
              text="EDIT"
              onClick={() => onEdit(promotion)}
            />
          )}

          {isActive && (
            <GeneralBtn
              type="button"
              className={styles.actionBtn}
              text="END PROMOTION"
              onClick={() => onDeactivate(promotion.promotion_id)}
            />
          )}
        </td>
      )}
    </tr>
  );
}

export default GeneralPromotionsRow;

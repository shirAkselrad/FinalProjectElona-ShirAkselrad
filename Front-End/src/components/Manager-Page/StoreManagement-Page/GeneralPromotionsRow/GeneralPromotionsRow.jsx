import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import styles from "./generalPromotionsRow.module.css";

function GeneralPromotionsRow({
  promotion,
  onEdit,
  onDeactivate,
  readOnly = false,
}) {
  const isActive = promotion.status === "Active";
  const isScheduled = promotion.status === "Scheduled";

  const formatDate = (date) =>
    new Date(date).toLocaleString("he-IL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

  return (
    <tr className={styles.row}>
      <td>{promotion.name}</td>
      <td>{promotion.discount_percentage}%</td>
      <td>₪{promotion.min_order_price}</td>
      <td>{formatDate(promotion.start_date)}</td>
      <td>{formatDate(promotion.end_date)}</td>

      <td>
        <span
          className={`${styles.status} ${
            isActive
              ? styles.active
              : isScheduled
                ? styles.scheduled
                : styles.inactive
          }`}
        >
          {promotion.status}
        </span>
      </td>

      {!readOnly && (
        <td>
          {isScheduled && (
            <GeneralBtn
              className={styles.actionBtn}
              text="EDIT"
              onClick={() => onEdit(promotion)}
            />
          )}

          {isActive && (
            <GeneralBtn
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

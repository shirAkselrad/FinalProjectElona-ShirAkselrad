//GeneralPromotionsTable.jsx
//responsible for displaying the general promotions table.
//supports management and read-only display modes.

import GeneralPromotionsRow from "../GeneralPromotionsRow/GeneralPromotionsRow.jsx";
import styles from "./generalPromotionsTable.module.css";

//displaying the general promotions table
function GeneralPromotionsTable({
  promotions,
  onEdit,
  onDeactivate,
  readOnly = false,
  variant = "default",
}) {
  return (
    <div className={styles.tableContainer}>
      <table
        className={`${styles.table} ${
          variant === "overview" ? styles.overview : ""
        }`}
      >
        <thead>
          <tr>
            <th>PROMOTION NAME</th>
            <th>DISCOUNT</th>
            <th>MINIMUM ORDER</th>
            <th>START DATE & TIME</th>
            <th>END DATE & TIME</th>
            <th>STATUS</th>
            {!readOnly && <th>ACTIONS</th>}
          </tr>
        </thead>

        <tbody>
          {promotions.length === 0 ? (
            <tr>
              <td colSpan={readOnly ? 6 : 7} className={styles.empty}>
                No promotions available.
              </td>
            </tr>
          ) : (
            promotions.map((promotion) => (
              <GeneralPromotionsRow
                key={promotion.promotion_id}
                promotion={promotion}
                onEdit={onEdit}
                onDeactivate={onDeactivate}
                readOnly={readOnly}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default GeneralPromotionsTable;

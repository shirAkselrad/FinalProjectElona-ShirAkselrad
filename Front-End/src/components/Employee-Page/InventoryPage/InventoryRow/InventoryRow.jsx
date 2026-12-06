//InventoryRow.jsx
//responsible for displaying the product details in the inventory table.
//displays the stock condition and available product actions.

import styles from "./inventoryRow.module.css";
import EditBtn from "../../../General/EditBtn/EditBtn.jsx";
import BrightGeneralBtn from "../../../General/BrightGeneralBtn/BrightGeneralBtn.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";
import useInventoryRow from "./useInventoryRow.js";

function InventoryRow({ inv, onEdit, onRemove, onImages, isManager = false }) {
  const { displayMessagePopup, changeStatus, closePopup, stockCondition } =
    useInventoryRow(inv, isManager, onRemove);

  return (
    <tr className={`${styles.row} ${styles[stockCondition] || ""}`}>
      {/*product details*/}
      <td>{inv.product_id}</td>
      <td>{inv.name}</td>
      <td>{inv.category}</td>
      <td>{inv.type}</td>
      <td>{inv.price}₪</td>
      <td>{inv.cost_price}₪</td>
      <td>{inv.discount}%</td>
      <td>{inv.quantity}</td>
      <td>{inv.min_stock ?? "-"}</td>
      <td>{inv.restock_required ? "Yes" : "No"}</td>

      {/*product actions*/}
      <td>
        <div className={styles.actions}>
          <EditBtn onClick={onEdit} />

          <BrightGeneralBtn text="PRODUCT PREVIEW" onClick={onImages} />

          <BrightGeneralBtn
            text={inv.status === "Active" ? "REMOVE" : "RESTORE"}
            onClick={changeStatus}
          />

          {/*display error messages*/}
          {displayMessagePopup.show && (
            <MessagePopup
              message={displayMessagePopup.message}
              type={displayMessagePopup.type}
              onClose={closePopup}
            />
          )}
        </div>
      </td>
    </tr>
  );
}

export default InventoryRow;

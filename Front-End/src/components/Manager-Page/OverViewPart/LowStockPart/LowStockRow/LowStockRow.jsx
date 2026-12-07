//LowStockRow.jsx
//responsible for displaying a product row in the stock alerts table.

import styles from "./lowStockRow.module.css";
import EditBtn from "../../../../General/EditBtn/EditBtn.jsx";

//get the product's stock status
function getStockStatus(quantity) {
  return Number(quantity) === 0 ? "OUT OF STOCK" : "LOW STOCK";
}

function LowStockRow({ product, onEdit }) {
  const status = getStockStatus(product.quantity);

  return (
    <tr className={styles.row}>
      <td className={styles.product}>{product.name}</td>

      <td>
        <span
          className={`${styles.status} ${
            status === "OUT OF STOCK" ? styles.outOfStock : styles.lowStock
          }`}
        >
          {status}
        </span>
      </td>

      <td className={styles.stock}>{product.quantity}</td>

      <td className={styles.edit}>
        <EditBtn onClick={onEdit} />
      </td>
    </tr>
  );
}

export default LowStockRow;

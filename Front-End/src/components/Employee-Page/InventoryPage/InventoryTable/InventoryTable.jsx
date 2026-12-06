//InventoryTable.jsx
//responsible for displaying the inventory table.
//handles opening and closing the product popups.

import styles from "./inventoryTable.module.css";
import InventoryRow from "../InventoryRow/InventoryRow.jsx";
import EditInventoryPopup from "../EditInventoryPopup/EditInventoryPopup.jsx";
import ProductPreviewPopup from "../ProductPreviewPopup/ProductPreviewPopup.jsx";
import { useState } from "react";

function InventoryTable({ inventory, onRemove, onSave, isManager = false }) {
  const [activePopup, setActivePopup] = useState(null);

  //open the edit product popup
  function openEditPopup(product) {
    setActivePopup({ type: "edit", product });
  }

  //open the product preview popup
  function openPreviewPopup(product) {
    setActivePopup({ type: "preview", product });
  }

  //close the active popup
  function closePopup() {
    setActivePopup(null);
  }

  return (
    <>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          {/*table column widths*/}
          <colgroup>
            <col className={styles.productIdCol} />
            <col className={styles.nameCol} />
            <col className={styles.categoryCol} />
            <col className={styles.categoryTypeCol} />
            <col className={styles.priceCol} />
            <col className={styles.costPriceCol} />
            <col className={styles.discountCol} />
            <col className={styles.quantityCol} />
            <col className={styles.minStockCol} />
            <col className={styles.restockCol} />
            <col className={styles.actionsCol} />
          </colgroup>

          {/*table headings*/}
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Category Type</th>
              <th>Price</th>
              <th>Cost Price</th>
              <th>Discount</th>
              <th>Quantity</th>
              <th>Min Stock</th>
              <th>Restock</th>
              <th>Actions</th>
            </tr>
          </thead>

          {/*display the inventory products*/}
          <tbody>
            {inventory.map((inv) => (
              <InventoryRow
                key={inv.product_id}
                inv={inv}
                isManager={isManager}
                onRemove={onRemove}
                onEdit={() => openEditPopup(inv)}
                onImages={() => openPreviewPopup(inv)}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/*display the edit product popup*/}
      {activePopup?.type === "edit" && (
        <EditInventoryPopup
          product={activePopup.product}
          onSave={onSave}
          isManager={isManager}
          onClose={closePopup}
        />
      )}

      {/*display the product preview popup*/}
      {activePopup?.type === "preview" && (
        <ProductPreviewPopup
          product={activePopup.product}
          isManager={isManager}
          onClose={closePopup}
        />
      )}
    </>
  );
}

export default InventoryTable;

//StoreOverview.jsx
//responsible for displaying the store overview and alerts.
//also displays order and product popups.

import styles from "./storeOverview.module.css";

import Title from "../../../General/Title/Title.jsx";
import OverviewLine from "../OverViewLine/OverViewLine.jsx";
import UnshippedOrders from "../UnshippedOrdersPart/UnshippedOrders/UnshippedOrders.jsx";
import LowStock from "../LowStockPart/LowStock/LowStock.jsx";
import PromotionAlerts from "../PromotionAlerts/PromotionAlerts.jsx";
import PendingRefunds from "../PendingRefunds/PendingRefunds.jsx";

import EditInventoryPopup from "../../../Employee-Page/InventoryPage/EditInventoryPopup/EditInventoryPopup.jsx";
import OrderPopupEdit from "../../../Employee-Page/OrdersPage/OrderPopupEdit-Window/OrderPopupEdit/OrderPopupEdit.jsx";
import OrderPopupView from "../../../Employee-Page/OrdersPage/OrderPopupView-Window/OrderPopupView/OrderPopupView.jsx";

import useStoreOverview from "./useStoreOverview.js";

function StoreOverview() {
  const {
    totalProducts,
    outOfStock,
    lowStock,
    stockAlerts,
    unshippedOrders,
    openStatusOrderId,
    setOpenStatusOrderId,
    selectedOrder,
    setSelectedOrder,
    viewOrder,
    setViewOrder,
    selectedProduct,
    setSelectedProduct,
    refundRefresh,
    onStatusChange,
    onSaveOrder,
    editViewedOrder,
    onSave,
  } = useStoreOverview();

  return (
    <div className={styles.storeOverview}>
      <Title text="Store Overview" />

      {/*store statistics*/}
      <div className={styles.overview}>
        <OverviewLine
          unshippedOrders={unshippedOrders.length}
          outOfStock={outOfStock.length}
          lowStock={lowStock.length}
          totalProducts={totalProducts}
        />
      </div>

      {/*unshipped orders*/}
      <div className={styles.unshippedOrders}>
        <UnshippedOrders
          orders={unshippedOrders}
          onStatusChange={onStatusChange}
          openStatusOrderId={openStatusOrderId}
          setOpenStatusOrderId={setOpenStatusOrderId}
          onView={setViewOrder}
          onEdit={setSelectedOrder}
          isManager={true}
        />
      </div>

      {/*pending refunds*/}
      <div className={styles.pendingRefunds}>
        <PendingRefunds refundRefresh={refundRefresh} />
      </div>

      {/*stock alerts*/}
      <div className={styles.lowStock}>
        <LowStock products={stockAlerts} onEdit={setSelectedProduct} />
      </div>

      {/*promotion alerts*/}
      <div>
        <PromotionAlerts />
      </div>

      {/*edit product popup*/}
      {selectedProduct && (
        <EditInventoryPopup
          product={selectedProduct}
          isManager={true}
          onSave={onSave}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/*view order popup*/}
      {viewOrder && (
        <OrderPopupView
          order={viewOrder}
          isManager={true}
          onClose={() => setViewOrder(null)}
          onEdit={editViewedOrder}
        />
      )}

      {/*edit order popup*/}
      {selectedOrder && (
        <OrderPopupEdit
          order={selectedOrder}
          onSave={onSaveOrder}
          onClose={() => setSelectedOrder(null)}
          onCancel={() => setSelectedOrder(null)}
          isManager={true}
        />
      )}
    </div>
  );
}

export default StoreOverview;

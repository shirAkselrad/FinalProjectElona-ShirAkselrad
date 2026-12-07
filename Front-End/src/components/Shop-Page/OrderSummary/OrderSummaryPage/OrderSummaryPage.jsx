//OrderSummaryPage.jsx
//responsible for displaying the order summary before payment.
//manages order details, client details, VAT and estimated delivery dates.

import styles from "./orderSummaryPage.module.css";
import { useEffect, useState } from "react";
import OrderSummaryTable from "../OrderSummaryTable/OrderSummaryTable.jsx";
import OrderSummaryTotal from "../OrderSummaryTotal/OrderSummaryTotal.jsx";
import OrderSummaryClientDetails from "../OrderSummaryClientDetails/OrderSummaryClientDetails.jsx";
import { useNavigate } from "react-router-dom";

import { initialOrder, calculateDeliveryDate } from "./orderSummaryPage.js";

import {
  getOrderReq,
  getClientDetailsReq,
  getVatPercentageReq,
} from "./orderSummaryPageReqs.js";

//displaying and managing the order summary page
function OrderSummaryPage() {
  const navigate = useNavigate();

  const [client, setClient] = useState(null); //client details
  const [vatPercentage, setVatPercentage] = useState(null); //VAT percentage
  const [order, setOrder] = useState(initialOrder); //order details

  //loading the order summary, client details and VAT percentage
  useEffect(() => {
    getOrderReq(setOrder);
    getClientDetailsReq(setClient);
    getVatPercentageReq(setVatPercentage);
  }, []);

  //redirecting the client to the payment page
  function handleContinueToPayment() {
    navigate("/payment");
  }

  //redirecting the client back to the shop
  function handleBackToShop() {
    navigate("/");
  }

  return (
    <div className={styles.orderSummaryPage}>
      <h1>ORDER SUMMARY</h1>

      <OrderSummaryTable items={order.items} />

      <div className={styles.bottomSection}>
        <OrderSummaryTotal
          order={order}
          vatPercentage={vatPercentage}
          minDeliveryDate={calculateDeliveryDate(order.min_delivery_days)}
          maxDeliveryDate={calculateDeliveryDate(order.max_delivery_days)}
        />

        <div className={styles.clientSection}>
          {client && (
            <OrderSummaryClientDetails
              client={client}
              onSave={setClient}
              onContinue={handleContinueToPayment}
              onBack={handleBackToShop}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderSummaryPage;

//paymentSuccessPageReqs.js
//responsible for retrieving the order loyalty points from the server.
//updates the points state with the prepared data.

import { preparePointsData } from "./paymentSuccessPage.js";

//getting the order points details from the server
export async function getOrderPointsReq(orderId, setPoints) {
  try {
    const response = await fetch(`/api/client/orders/${orderId}/points`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error("Couldn't get order points");
    }

    const data = await response.json();

    if (data.success) {
      setPoints(preparePointsData(data));
    }
  } catch (error) {
    console.error("Couldn't get order points:", error);
  }
}

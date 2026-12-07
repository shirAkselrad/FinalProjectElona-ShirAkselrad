//orderSummaryPageReqs.js
//responsible for sending order summary requests to the server.
//retrieves order details, client details and the current VAT percentage.

//getting the order summary and calculated order totals
export async function getOrderReq(setOrder) {
  try {
    const response = await fetch("/api/orderSummary/getOrderSummary");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    setOrder(data);
  } catch (error) {
    console.error("Error getting order summary:", error);
  }
}

//getting the client details
export async function getClientDetailsReq(setClient) {
  try {
    const response = await fetch("/api/client/getDetails");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.success) {
      setClient(data.client);
    }
  } catch (error) {
    console.error("Error getting client details:", error);
  }
}

//getting the current VAT percentage
export async function getVatPercentageReq(setVatPercentage) {
  try {
    const response = await fetch("/api/shop/vatSettings");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error("Couldn't get VAT percentage");
    }

    setVatPercentage(Number(data.vat_percentage));
  } catch (error) {
    console.error("Error getting VAT percentage:", error);
  }
}

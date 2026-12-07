//useOrdersByStatus.js
//responsible for managing orders by status data and calculations.

import { useState, useEffect } from "react";
import { fetchOrdersByStatus } from "./ordersByStatusReqs.js";

//load orders grouped by status
async function loadOrdersByStatus(from, to, setOrdersData) {
  try {
    const data = await fetchOrdersByStatus(from, to);

    if (data.success) {
      setOrdersData(
        data.orders.map((item) => ({
          status: item.status,
          orders: Number(item.orders),
        })),
      );
    }
  } catch (error) {
    console.error("Error getting orders by status:", error);
  }
}

//manage orders by status data
function useOrdersByStatus(dateRange) {
  const [ordersData, setOrdersData] = useState([]);
  const { from, to } = dateRange;

  useEffect(() => {
    loadOrdersByStatus(from, to, setOrdersData);
  }, [from, to]);

  const totalOrders = ordersData.reduce((sum, item) => sum + item.orders, 0);

  return { ordersData, totalOrders };
}

export default useOrdersByStatus;

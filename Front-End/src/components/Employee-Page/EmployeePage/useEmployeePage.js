//useEmployeePage.js
//responsible for getting and managing the employee page data.
//loads clients, inventory and orders from the BE.

import { useEffect, useState } from "react";

//get the requested data from the BE
async function getEmployeeData(resource, setData) {
  try {
    const response = await fetch(`/api/employee/${resource}`);

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    setData(data[resource]);
  } catch (error) {
    console.error(`Error getting ${resource}:`, error);
  }
}

//manage the employee page data
function useEmployeePage() {
  const [clients, setClients] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getEmployeeData("clients", setClients);
    getEmployeeData("inventory", setInventory);
    getEmployeeData("orders", setOrders);
  }, []);

  return {
    clients,
    setClients,
    inventory,
    setInventory,
    orders,
    setOrders,
  };
}

export default useEmployeePage;

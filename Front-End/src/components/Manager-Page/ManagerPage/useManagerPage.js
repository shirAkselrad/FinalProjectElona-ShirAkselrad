//useManagerPage.js
//responsible for getting and managing the manager's data.
//also handles inventory updates.

import { useState, useEffect } from "react";

//send a GET request to the server
async function getManagerData(path) {
  const response = await fetch(path, {
    method: "GET",
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//get all inventory products
async function getInventory(setInventory) {
  try {
    const data = await getManagerData("/api/manager/inventory");

    if (data.success) setInventory(data.inventory);
  } catch (error) {
    console.error("Error getting inventory: ", error);
  }
}

//get all orders
async function getOrders(setManagerOrders) {
  try {
    const data = await getManagerData("/api/manager/orders");

    console.log([...new Set(data.orders.map((order) => order.status))]);
    setManagerOrders(data.orders);
  } catch (error) {
    console.error("Error getting orders: ", error);
  }
}

//get all users
async function getUsers(setUsers) {
  try {
    const data = await getManagerData("/api/manager/users");

    if (data.success) setUsers(data.users);
  } catch (error) {
    console.error("Error getting users: ", error);
  }
}

//load the manager's initial data
function useManagerData() {
  const [users, setUsers] = useState([]);
  const [managerOrders, setManagerOrders] = useState([]);
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    getInventory(setInventory);
  }, []);

  useEffect(() => {
    getOrders(setManagerOrders);
  }, []);

  useEffect(() => {
    getUsers(setUsers);
  }, []);

  return {
    users,
    setUsers,
    managerOrders,
    setManagerOrders,
    inventory,
    setInventory,
  };
}

//update a specific inventory product
function updateInventoryProduct(setInventory, updatedInv) {
  setInventory((prevInventory) =>
    prevInventory.map((inv) =>
      inv.product_id === updatedInv.product_id ? updatedInv : inv,
    ),
  );
}

//manage inventory actions
function getInventoryActions(setInventory) {
  function onSave(editedInv) {
    updateInventoryProduct(setInventory, editedInv);
  }

  function onRemove(updatedInv) {
    updateInventoryProduct(setInventory, updatedInv);
  }

  return { onSave, onRemove };
}

//manage the manager page data and actions
function useManagerPage() {
  const data = useManagerData();
  const actions = getInventoryActions(data.setInventory);

  return { ...data, ...actions };
}

export default useManagerPage;

//EmployeePage.jsx
//responsible for displaying the employee interface.
//loads and manages clients, inventory and orders.

import styles from "./employeePage.module.css";
import Menu from "../../General/ManagerAndEmployee/Menu/Menu.jsx";
import { FaUser, FaBox, FaRegDotCircle } from "react-icons/fa";
import { FaBoxesStacked } from "react-icons/fa6";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

//employee navigation menu
const employeeMenu = [
  {
    text: "Overview",
    value: "Overview",
    path: "/employeePage",
    icon: <FaRegDotCircle />,
  },
  {
    text: "Clients",
    value: "Clients",
    path: "/employeePage/clients",
    icon: <FaUser />,
  },
  {
    text: "Inventory",
    value: "Inventory",
    path: "/employeePage/inventory",
    icon: <FaBoxesStacked />,
  },
  {
    text: "Orders",
    value: "Orders",
    path: "/employeePage/orders",
    icon: <FaBox />,
  },
];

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

//display the employee interface and manage its data
function EmployeePage() {
  const [clients, setClients] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [orders, setOrders] = useState([]);

  //load employee data
  useEffect(() => {
    getEmployeeData("clients", setClients);
    getEmployeeData("inventory", setInventory);
    getEmployeeData("orders", setOrders);
  }, []);

  const employeeData = {
    clients,
    setClients,
    inventory,
    setInventory,
    orders,
    setOrders,
  };

  return (
    <main className={styles.employeePage}>
      <div className={styles.content}>
        {/*display the selected employee page*/}
        <Outlet context={employeeData} />

        {/*employee navigation menu*/}
        <Menu items={employeeMenu} />
      </div>
    </main>
  );
}

export default EmployeePage;

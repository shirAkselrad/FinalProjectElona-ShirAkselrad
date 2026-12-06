//EmployeePage.jsx
//responsible for displaying the employee interface.
//includes the navigation menu and the employee pages.

import styles from "./employeePage.module.css";
import Menu from "../../General/ManagerAndEmployee/Menu/Menu.jsx";
import { FaUser, FaBox, FaRegDotCircle } from "react-icons/fa";
import { FaBoxesStacked } from "react-icons/fa6";
import { Outlet } from "react-router-dom";
import useEmployeePage from "./useEmployeePage.js";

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

function EmployeePage() {
  const employeeData = useEmployeePage();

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

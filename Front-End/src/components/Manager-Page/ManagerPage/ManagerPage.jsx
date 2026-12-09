//ManagerPage.jsx
//responsible for displaying the manager's interface.
//provides the manager's data to the management pages.

import styles from "./managerPage.module.css";
import { Outlet } from "react-router-dom";
import Menu from "../../General/ManagerAndEmployee/Menu/Menu.jsx";
import { FaRegDotCircle, FaUser, FaBox, FaRegStar } from "react-icons/fa";
import { FaBoxesStacked } from "react-icons/fa6";
import { FiClipboard, FiSettings, FiRotateCcw } from "react-icons/fi";
import useManagerPage from "./useManagerPage.js";

function ManagerPage() {
  const managerData = useManagerPage();

  //manager navigation options
  const managerMenu = [
    {
      text: "Overview",
      value: "overview",
      path: "/managerPage/overview",
      icon: <FaRegDotCircle />,
    },
    {
      text: "Users",
      value: "users",
      path: "/managerPage/users",
      icon: <FaUser />,
    },
    {
      text: "Inventory",
      value: "inventory",
      path: "/managerPage/inventory",
      icon: <FaBoxesStacked />,
    },
    {
      text: "Orders",
      value: "orders",
      path: "/managerPage/orders",
      icon: <FaBox />,
    },
    {
      value: "refunds",
      text: "Refunds",
      icon: <FiRotateCcw />,
      path: "/managerPage/refunds",
    },
    {
      text: "Customer Reviews",
      value: "reviews",
      path: "/managerPage/reviews",
      icon: <FaRegStar />,
    },
    {
      text: "Reports & Analytics",
      value: "reports",
      path: "/managerPage/reports",
      icon: <FiClipboard />,
    },
    {
      text: "Store Management",
      value: "storeManagement",
      path: "/managerPage/storeManagement",
      icon: <FiSettings />,
    },
  ];

  return (
    <main className={styles.managerPage}>
      <div className={styles.content}>
        {/*manager page content*/}
        <div className={styles.pageContent}>
          <Outlet context={managerData} />
        </div>

        {/*manager navigation menu*/}
        <Menu items={managerMenu} />
      </div>
    </main>
  );
}

export default ManagerPage;

//Menu.jsx
//responsible for displaying the management navigation menu.
//also marks the current active page.

import MenuLine from "../../MenuLine/MenuLine.jsx";
import styles from "./menu.module.css";
import { useNavigate, useLocation } from "react-router-dom";

function Menu({ items }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className={styles.menu}>
      {/*menu header*/}
      <div className={styles.header}>
        <h2>Menu</h2>

        <div className={styles.decoration} aria-hidden="true">
          <span className={styles.line} />
          <span className={styles.diamond} />
          <span className={styles.line} />
        </div>
      </div>

      {/*display the available menu items*/}
      <div className={styles.menuLines}>
        {items.map((item) => (
          <MenuLine
            key={item.value}
            text={item.text}
            icon={item.icon}
            active={location.pathname === item.path}
            onClick={() => navigate(item.path)}
          />
        ))}
      </div>
    </div>
  );
}

export default Menu;

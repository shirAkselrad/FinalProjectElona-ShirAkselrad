//MainLayout.jsx
//responsible for defining the main application layout.
//displays the shared header, page content and footer.

import { Outlet } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import styles from "./mainLayout.module.css";

//displaying the main layout shared by the application pages
function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.content}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
export default MainLayout;

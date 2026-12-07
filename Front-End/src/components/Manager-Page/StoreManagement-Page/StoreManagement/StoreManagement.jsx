//StoreManagement.jsx
//responsible for displaying the store management screen.
//allows the manager to navigate between the different store settings.

import styles from "./storeManagement.module.css";

import ShippingSettings from "../ShippingSettings/ShippingSettings.jsx";
import PointsSettings from "../PointsSettings/PointsSettings.jsx";
import GeneralPromotions from "../GeneralPromotions/GeneralPromotions.jsx";
import ProductsOnSale from "../ProductsOnSale/ProductsOnSale.jsx";
import { useOutletContext } from "react-router-dom";
import { useState } from "react";
import CategoryBtn from "../../../Shop-Page/CategoryBtn/CategoryBtn.jsx";
import VatSettings from "../VatSettings/VatSettings.jsx";

//displaying the selected store management section
function StoreManagement() {
  const { inventory, onSave, onRemove } = useOutletContext();
  const [selectedSection, setSelectedSection] = useState("shipping");
  return (
    <div className={styles.storeManagement}>
      <h1>Store Management</h1>

      <div className={styles.filters}>
        <CategoryBtn
          text="SHIPPING SETTINGS"
          active={selectedSection === "shipping"}
          onClick={() => setSelectedSection("shipping")}
          variant="light"
        />

        <CategoryBtn
          text="LOYALTY POINTS"
          active={selectedSection === "points"}
          onClick={() => setSelectedSection("points")}
          variant="light"
        />
        <CategoryBtn
          text="VAT SETTINGS"
          active={selectedSection === "vat"}
          onClick={() => setSelectedSection("vat")}
          variant="light"
        />

        <CategoryBtn
          text="GENERAL PROMOTIONS"
          active={selectedSection === "promotions"}
          onClick={() => setSelectedSection("promotions")}
          variant="light"
        />

        <CategoryBtn
          text="PRODUCTS ON SALE"
          active={selectedSection === "products"}
          onClick={() => setSelectedSection("products")}
          variant="light"
        />
      </div>

      <div className={styles.section}>
        {selectedSection === "shipping" && <ShippingSettings />}

        {selectedSection === "points" && <PointsSettings />}
        {selectedSection === "vat" && <VatSettings />}

        {selectedSection === "promotions" && <GeneralPromotions />}

        {selectedSection === "products" && (
          <ProductsOnSale
            inventory={inventory}
            onSave={onSave}
            onRemove={onRemove}
          />
        )}
      </div>
    </div>
  );
}
export default StoreManagement;

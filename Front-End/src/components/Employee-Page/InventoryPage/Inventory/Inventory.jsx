//Inventory.jsx
//responsible for displaying the inventory management page.
//includes filters, inventory table and categories management.

import styles from "./inventory.module.css";
import SearchBar from "../../../General/SearchBar/SearchBar";
import InventoryTable from "../InventoryTable/InventoryTable";
import SectionTitle from "../../SectionTitle/SectionTitle";
import CategoriesTable from "../CategoriesManagement/CategoriesTable/CategoriesTable.jsx";
import ManagementFilters from "../../../General/ManagmentFilters/ManagementFilters.jsx";
import ManagementLegend from "../../../General/ManagementLegend/ManagementLegend.jsx";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn.jsx";
import AddProduct from "../AddProductPopup/AddProduct/AddProduct.jsx";
import AddCategoryPopup from "../../../Manager-Page/ProductCategory/AddCategoryPopup/AddCategoryPopup.jsx";
import useInventory from "./useInventory.js";
import { getActiveFilterCount, getLegendItems } from "./inventory.js";

function Inventory({ isManager = false }) {
  const {
    inventory,
    categories,
    searchValue,
    setSearchValue,
    filters,
    showFilters,
    setShowFilters,
    showAddProduct,
    setShowAddProduct,
    showAddCategory,
    setShowAddCategory,
    getCategories,
    onSave,
    onSaveImgs,
    onRemove,
    handleProductAdded,
    handleCategoryAdded,
  } = useInventory(isManager);

  const activeFilterCount = getActiveFilterCount(filters);
  const legendItems = getLegendItems(inventory, styles);

  return (
    <div className={styles.inventory}>
      <div className={styles.top}>
        <SectionTitle title="Inventory" />
      </div>

      {/*search products*/}
      <div className={styles.search}>
        <SearchBar searchValue={searchValue} setSearchValue={setSearchValue} />
      </div>

      <div className={styles.inventoryToolbar}>
        {/*inventory stock legend*/}
        <ManagementLegend items={legendItems} />

        {/*inventory filters and actions*/}
        <div className={styles.filtersArea}>
          <GeneralBtn
            type="button"
            text={`Filters${activeFilterCount ? ` (${activeFilterCount})` : ""} ${
              showFilters ? "−" : "+"
            }`}
            className={`${styles.filtersToggle} ${
              showFilters ? styles.filtersToggleActive : ""
            }`}
            onClick={() => setShowFilters((prev) => !prev)}
          />

          <GeneralBtn
            type="button"
            text="+ ADD PRODUCT"
            className={styles.addProduct}
            onClick={() => setShowAddProduct(true)}
          />

          {/*only the manager can add categories*/}
          {isManager && (
            <GeneralBtn
              type="button"
              text="+ ADD CATEGORY"
              className={styles.addProduct}
              onClick={() => setShowAddCategory(true)}
            />
          )}

          {showFilters && (
            <div className={styles.filtersDropdown}>
              <ManagementFilters title="FILTER INVENTORY" filters={filters} />
            </div>
          )}
        </div>
      </div>

      {/*display the matching products*/}
      {inventory.length > 0 ? (
        <InventoryTable
          onSave={onSave}
          onSaveImgs={onSaveImgs}
          onRemove={onRemove}
          inventory={inventory}
          isManager={isManager}
        />
      ) : (
        <div className={styles.noResults}>
          <h3>NO MATCHING PRODUCTS</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}

      {/*display the existing categories and types*/}
      <CategoriesTable
        categories={categories}
        isManager={isManager}
        onRefreshCategories={getCategories}
      />

      {/*add product popup*/}
      {showAddProduct && (
        <AddProduct
          onClose={() => setShowAddProduct(false)}
          onProductAdded={handleProductAdded}
          isManager={isManager}
        />
      )}

      {/*add category popup*/}
      {isManager && showAddCategory && (
        <AddCategoryPopup
          categories={categories}
          onClose={() => setShowAddCategory(false)}
          onRefreshCategories={handleCategoryAdded}
        />
      )}
    </div>
  );
}

export default Inventory;

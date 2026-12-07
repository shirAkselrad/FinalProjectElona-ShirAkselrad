//ShopPage.jsx
//responsible for displaying and managing the main shop screen.
//handles the shop state, product filtering and user interactions.

import styles from "./shopPage.module.css";
import MessagePopup from "../../General/MessagePopup/MessagePopup.jsx";
import SearchBar from "../../General/SearchBar/SearchBar.jsx";
import CategoryBtn from "../CategoryBtn/CategoryBtn.jsx";
import ProductsGrid from "../ProductsGrid/ProductsGrid.jsx";
import { useState, useEffect } from "react";
import { useCart } from "../../../context/CartContext.jsx";
import ProductPopup from "../ProductInfoPopup/ProductPopup/ProductPopup.jsx";
import PromotionBanner from "../PromotionBanner/PromotionBanner.jsx";
import FilterPanel from "../Filter/FilterPanel/FilterPanel.jsx";
import GeneralBtn from "../../General/GeneralBtn/GeneralBtn.jsx";

import {
  initialFilters,
  initialFilterOptions,
  initialPopup,
} from "./shopPage.js";

import {
  getCategoriesReq,
  getFilterOptionsReq,
  getProductsReq,
  getFrontImgsReq,
} from "./shopPageReqs.js";

import {
  handleViewDetails,
  handleCategoryChange,
  handleTypeChange,
} from "./shopPageActions.js";

import { handleAddToCart } from "./shopPageCart.js";

//displaying and managing the main shop screen
function ShopPage() {
  //filter panel visibility and selected filters
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ ...initialFilters });
  const [filterOptions, setFilterOptions] = useState({
    ...initialFilterOptions,
  });

  //shop categories, products and loading state
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  //product images and selected product
  const [frontImgs, setFrontImgs] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  //refreshing the cart amount
  const { getCartAmount } = useCart();

  //message popup state
  const [popup, setPopup] = useState({ ...initialPopup });

  //adding the selected product to the cart
  function addProductToCart(product, quantity) {
    return handleAddToCart(product, quantity, {
      selectedProduct,
      setSelectedProduct,
      getCartAmount,
      setPopup,
    });
  }

  //loading the initial shop data
  useEffect(() => {
    getFrontImgsReq(setFrontImgs);
    getCategoriesReq(setCategories);
    getFilterOptionsReq(setFilterOptions);
  }, []);

  //loading products after the selected filters change
  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      getProductsReq(filters, setProducts, setPopup, setLoading);
    }, 350);

    return () => clearTimeout(timeout);
  }, [filters]);

  return (
    <div>
      <PromotionBanner />

      <div className={styles.shopPage}>
        {showFilters && (
          <div className={styles.filterPanelWrapper}>
            <FilterPanel
              filters={filters}
              setFilters={setFilters}
              filterOptions={filterOptions}
              onClose={() => setShowFilters(false)}
            />
          </div>
        )}

        <div className={styles.controls}>
          {popup.show && (
            <MessagePopup
              message={popup.message}
              type={popup.type}
              autoClose={popup.autoClose}
              onClose={() => setPopup({ ...initialPopup })}
            />
          )}

          <div className={styles.searchRow}>
            <GeneralBtn
              text="FILTER ☷"
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              className={styles.filterBtn}
            />

            <SearchBar
              searchValue={filters.search}
              setSearchValue={(search) =>
                setFilters((prev) => ({ ...prev, search }))
              }
            />
          </div>

          <div className={styles.categories}>
            <CategoryBtn
              text="ALL"
              active={filters.category_id === ""}
              onClick={() => handleCategoryChange("", setFilters)}
            />

            {categories.map((category) => (
              <CategoryBtn
                key={category.category_id}
                text={category.name.toUpperCase()}
                active={filters.category_id === category.category_id}
                onClick={() =>
                  handleCategoryChange(category.category_id, setFilters)
                }
              />
            ))}
          </div>

          {filters.category_id !== "" && (
            <div className={styles.subcategories}>
              <CategoryBtn
                text="ALL TYPES"
                active={filters.type_id === ""}
                onClick={() => handleTypeChange("", setFilters)}
              />

              {categories
                .find(
                  (category) => category.category_id === filters.category_id,
                )
                ?.types.map((type) => (
                  <CategoryBtn
                    key={type.type_id}
                    text={type.name.toUpperCase()}
                    active={filters.type_id == type.type_id}
                    onClick={() => handleTypeChange(type.type_id, setFilters)}
                  />
                ))}
            </div>
          )}
        </div>

        <div className={styles.productsSection}>
          <div className={styles.productsArea}>
            {loading ? null : products.length > 0 ? (
              <ProductsGrid
                products={products}
                frontImgs={frontImgs}
                onViewDetails={(product) =>
                  handleViewDetails(product, setPopup, setSelectedProduct)
                }
                onAddToCart={addProductToCart}
              />
            ) : (
              <div className={styles.noResults}>
                <h3>NO MATCHING PRODUCTS</h3>
                <p>Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </div>

        {selectedProduct && (
          <ProductPopup
            product={selectedProduct}
            images={selectedProduct.images}
            onAddToCart={addProductToCart}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </div>
    </div>
  );
}

export default ShopPage;

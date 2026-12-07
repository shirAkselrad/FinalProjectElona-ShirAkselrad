//shopPageActions.js
//responsible for handling product and category selection in the shop.
//updates the selected filters and opens the product details popup.

import { getProductImgsReq } from "./shopPageReqs.js";

//getting the selected product images and opening its details popup
export async function handleViewDetails(product, setPopup, setSelectedProduct) {
  const images = await getProductImgsReq(product.product_id, setPopup);

  if (images) {
    setSelectedProduct({
      ...product,
      images,
    });
  }
}

//updating the selected category and resetting the selected type
export function handleCategoryChange(categoryId, setFilters) {
  setFilters((prev) => ({
    ...prev,
    category_id: categoryId,
    type_id: "",
  }));
}

//updating the selected category type
export function handleTypeChange(typeId, setFilters) {
  setFilters((prev) => ({
    ...prev,
    type_id: typeId,
  }));
}

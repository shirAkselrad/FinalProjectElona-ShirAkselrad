//shopPage.js
//contains the initial values and data preparation functions for the shop.
//handles category filtering, product colors and product request URL creation.

export const initialFilters = {
  category_id: "",
  type_id: "",
  search: "",
  sort: "",
  minPrice: "",
  maxPrice: "",
  colors: [],
};

export const initialFilterOptions = {
  minPrice: 0,
  maxPrice: 0,
  colors: [],
};

export const initialPopup = {
  show: false,
  message: "",
  type: "",
  autoClose: false,
};

//filtering active categories and their active types
export function prepareCategories(categories) {
  return categories
    .filter((category) => category.status === "Active")
    .map((category) => ({
      ...category,
      types: category.types.filter((type) => type.status === "Active"),
    }));
}

//converting the product colors into an array
export function prepareProducts(products) {
  return products.map((product) => ({
    ...product,
    colors: product.colors
      ? product.colors.split(",").map((color) => color.trim())
      : [],
  }));
}

//building the products request URL according to the selected filters
export function buildProductsUrl(filters) {
  return `/api/shop/getProducts?category_id=${filters.category_id}&type_id=${filters.type_id}&search=${encodeURIComponent(filters.search)}&sort=${filters.sort}&minPrice=${filters.minPrice}&maxPrice=${filters.maxPrice}&colors=${filters.colors.join(",")}`;
}

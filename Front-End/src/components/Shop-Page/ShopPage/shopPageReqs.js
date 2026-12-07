//shopPageReqs.js
//responsible for handling the shop API requests.
//retrieves categories, products, images, filter options and adds products to the cart.

import {
  prepareCategories,
  prepareProducts,
  buildProductsUrl,
} from "./shopPage.js";

//getting the active categories and their active types
export async function getCategoriesReq(setCategories) {
  try {
    const response = await fetch("/api/shop/getCategories", {
      method: "GET",
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();

    setCategories(prepareCategories(data.categories));
  } catch (error) {
    console.error("Couldn't get categories: ", error);
  }
}

//getting the available filter options
export async function getFilterOptionsReq(setFilterOptions) {
  try {
    const response = await fetch("/api/shop/getFilterOptions", {
      method: "GET",
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    if (data.success) {
      setFilterOptions({
        minPrice: data.minPrice,
        maxPrice: data.maxPrice,
        colors: data.colors,
      });
    }
  } catch (error) {
    console.error("Couldn't get filter options: ", error);
  }
}

//getting the products according to the selected filters
export async function getProductsReq(
  filters,
  setProducts,
  setPopup,
  setLoading,
) {
  try {
    const response = await fetch(buildProductsUrl(filters), {
      method: "GET",
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    if (!data.success) {
      setPopup({ show: true, message: data.message, type: "error" });
      return;
    }
    setProducts(prepareProducts(data.products));
  } catch (error) {
    console.log("Error getting products, error: ", error);
    setPopup({
      show: true,
      message: "Couldn't connect to the server",
      type: "error",
    });
  } finally {
    setLoading(false);
  }
}

//getting the front image of each product
export async function getFrontImgsReq(setFrontImgs) {
  try {
    const response = await fetch("/api/shop/getFrontImgs", {
      method: "GET",
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();

    setFrontImgs(data.imgs);
  } catch (error) {
    console.log("Error getting front imgs, error: ", error);
  }
}

//getting all the images of the selected product
export async function getProductImgsReq(product_id, setPopup) {
  try {
    const response = await fetch(`/api/shop/getProductImgs/${product_id}`, {
      method: "GET",
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    if (!data.success) {
      setPopup({ show: true, message: data.message, type: "error" });
      return null;
    }
    return data.imgs;
  } catch (error) {
    setPopup({
      show: true,
      message: "Couldn't get product images",
      type: "error",
    });
    return null;
  }
}

//sending a request to add a product to the cart
export async function addToCartReq(product, quantity) {
  const response = await fetch("/api/cart/addToCart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_id: product.product_id,
      quantity: quantity,
    }),
  });

  const data = await response.json();

  return { response, data };
}

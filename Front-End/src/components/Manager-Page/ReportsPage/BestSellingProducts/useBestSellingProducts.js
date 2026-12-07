//useBestSellingProducts.js
//responsible for managing best selling products data.

import { useState, useEffect } from "react";
import { fetchBestSellingProducts } from "./bestSellingProductsReqs.js";

//load best selling products
async function loadBestSellingProducts(from, to, setProducts) {
  try {
    const data = await fetchBestSellingProducts(from, to);

    if (data.success) setProducts(data.products);
  } catch (error) {
    console.error("Error getting best selling products:", error);
  }
}

//manage best selling products
function useBestSellingProducts(dateRange) {
  const [products, setProducts] = useState([]);
  const { from, to } = dateRange;

  useEffect(() => {
    loadBestSellingProducts(from, to, setProducts);
  }, [from, to]);

  return products;
}

export default useBestSellingProducts;

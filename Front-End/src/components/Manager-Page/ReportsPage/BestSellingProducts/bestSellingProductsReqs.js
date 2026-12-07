//bestSellingProductsReqs.js
//responsible for fetching best selling products data.

//get the 10 best selling products
export async function fetchBestSellingProducts(from, to) {
  const response = await fetch(
    `/api/manager/bestSellingProducts?from=${from}&to=${to}`,
    { method: "GET" },
  );

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

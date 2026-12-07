//inventoryReqs.js
//responsible for getting and updating inventory data in the BE.

//send a GET request to the BE
async function getRequest(url) {
  const response = await fetch(url);

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

  return await response.json();
}

//get the available inventory filters
async function getFilterOptions(isManager, setOptions) {
  try {
    const url = isManager
      ? "/api/manager/inventory/filterOptions"
      : "/api/employee/inventory/filterOptions";

    const data = await getRequest(url);

    if (data.success) {
      setOptions({
        statusOptions: ["All Statuses", ...data.statuses],
        stockOptions: ["All Stock", ...data.stocks],
      });
    }
  } catch (error) {
    console.error("Error getting filter options:", error);
  }
}

//get the filtered inventory
async function getInventory(isManager, filters, setInventory) {
  try {
    const url = isManager
      ? "/api/manager/inventory"
      : "/api/employee/inventory";

    const params = new URLSearchParams(filters);
    const data = await getRequest(`${url}?${params}`);

    if (data.success) setInventory(data.inventory);
  } catch (error) {
    console.error("Error getting inventory:", error);
  }
}

//get all categories and their types
async function getCategories(isManager, setCategories) {
  try {
    const url = isManager
      ? "/api/manager/getCategories"
      : "/api/employee/categories";

    const data = await getRequest(url);

    if (data.success) setCategories(data.categories);
  } catch (error) {
    console.error("Error getting categories:", error);
  }
}

//update the product images
async function saveProductImgs(product_id, imgsData, isManager) {
  try {
    const url = isManager
      ? `/api/manager/deleteProductImgs/${product_id}`
      : `/api/employee/deleteProductImgs/${product_id}`;

    const response = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imgsData }),
    });

    const data = await response.json();
    return data.success === true;
  } catch (error) {
    console.error("Error updating product images:", error);
    return false;
  }
}

export { getFilterOptions, getInventory, getCategories, saveProductImgs };

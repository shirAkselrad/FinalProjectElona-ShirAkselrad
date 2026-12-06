//categoryTypes.js
//responsible for updating the category type status in the BE.

//change the category type status
async function changeCategoryTypeStatus(type, onRefreshCategories) {
  const newStatus = type.status === "Active" ? "Not Active" : "Active";

  try {
    const response = await fetch("/api/manager/changeCategoryTypeStatus", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type_id: type.type_id,
        status: newStatus,
      }),
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    onRefreshCategories?.();
  } catch (error) {
    console.error("Couldn't update category type status", error);
  }
}

export { changeCategoryTypeStatus };

//editInventoryReqs.js
//responsible for getting product images and updating products in the BE.

//get the existing product images
async function getProductImgs(productId, isManager, setProductImgs) {
  try {
    const url = isManager
      ? `/api/manager/getProductImages/${productId}`
      : `/api/employee/getProductImages/${productId}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) throw new Error(data.message);

    setProductImgs(data.files.sort((a, b) => a.file_number - b.file_number));
  } catch (error) {
    console.error("Couldn't get product images:", error);
  }
}

//prepare the edited product and its images for the BE
function createEditedProductFormData(productToSave) {
  const formData = new FormData();
  const { images, ...productData } = productToSave;
  formData.append("product", JSON.stringify(productData));

  const imagesData = images.map((img) => ({
    file_name: img.file_name,
    file_number: img.file_number,
    path: img.path || null,
  }));

  formData.append("images", JSON.stringify(imagesData));

  images.forEach((img) => {
    if (img.file instanceof File) formData.append("uploading-files", img.file);
  });
  return formData;
}

//send the updated product to the BE
async function updateProduct(productToSave, productId, isManager) {
  const formData = createEditedProductFormData(productToSave);

  const url = isManager
    ? `/api/manager/editedProduct/${productId}`
    : `/api/employee/editedProduct/${productId}`;

  const response = await fetch(url, {
    method: "PUT",
    body: formData,
  });

  return await response.json();
}

export { getProductImgs, updateProduct };

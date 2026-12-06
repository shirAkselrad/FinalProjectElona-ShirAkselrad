//productImagesReqs.js
//responsible for preparing and sending the new product to the BE.

//prepare the product and its images for the BE
function createProductFormData(productToSave) {
  const formData = new FormData();
  const { images, ...productData } = productToSave;

  formData.append("product", JSON.stringify(productData));

  const imagesData = images.map((image) => ({
    file_name: image.file_name,
    file_number: image.file_number,
  }));

  formData.append("images", JSON.stringify(imagesData));

  images.forEach((image) => {
    formData.append("uploading-files", image.file);
  });
  return formData;
}

//create the product in the DB
async function createProduct(productToSave, isManager) {
  try {
    const formData = createProductFormData(productToSave);
    const url = isManager
      ? "/api/manager/createProduct"
      : "/api/employee/createProduct";

    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });
    return await response.json();
  } catch (error) {
    console.error("Error at creating a new product:", error);
    return {
      success: false,
      message: "Couldn't add product",
    };
  }
}

export { createProduct };

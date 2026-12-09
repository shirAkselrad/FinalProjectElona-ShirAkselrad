//imageValidation.js
//responsible for checking duplicate product images.
//compares images according to their hash values.

//calculate the hash value of an image
async function calculateFileHash(file) {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);

  return Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

//get the hash value of an existing image
async function getImageHash(image) {
  if (image.file instanceof File) return calculateFileHash(image.file);

  const response = await fetch(image.path);

  if (!response.ok) throw new Error("Couldn't get product image");

  return calculateFileHash(response);
}

//filter duplicate images
async function getUniqueFiles(files, existingImages) {
  const hashes = [];
  const uniqueFiles = [];

  for (const image of existingImages) {
    const hash = await getImageHash(image);
    hashes.push(hash);
  }

  for (const file of files) {
    const hash = await calculateFileHash(file);

    if (!hashes.includes(hash)) {
      hashes.push(hash);
      uniqueFiles.push(file);
    }
  }

  return uniqueFiles;
}

export { getUniqueFiles };

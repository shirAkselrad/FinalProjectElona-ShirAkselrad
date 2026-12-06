const path = require("path");
const multer = require("multer");
const { editError } = require("./editTransaction");

const uploadPath = path.join(
  __dirname,
  "..",
  "..",
  "..",
  "..",
  "..",
  "Front-End",
  "src",
  "assets",
  "productsFiles",
);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

//adapting existing and new images to the same data format
const formatEditedImages = (images, files) => {
  let fileIndex = 0;
  const editedImages = images.map((image) => {
    if (image.path) return image;
    const file = files[fileIndex++];
    if (!file) throw new Error("Missing image file");
    return {
      file_name: image.file_name,
      file_number: image.file_number,
      path: `/src/assets/productsFiles/${file.filename}`,
    };
  });
  if (fileIndex !== files.length) throw new Error("Invalid image file");
  return editedImages;
};

//preparing the edited product and its images
const prepareEditedProduct = (req, res, next) => {
  try {
    const product = JSON.parse(req.body.product);
    const images = JSON.parse(req.body.images);
    if (!Array.isArray(images) || images.length === 0)
      return res.status(400).json({
        success: false,
        message: "Product must have at least one image",
      });
    req.editedImages = formatEditedImages(images, req.files);
    req.body.product = product;
    next();
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Invalid product data",
    });
  }
};

//adapting images data to the SQL insert format
const formatImagesForDB = (images, product_id) => {
  return images.map((image) => [
    image.file_name,
    product_id,
    image.file_number,
    image.path,
  ]);
};

//inserting the updated product images
const insertEditedImages = (req, res, next) => {
  const { product_id } = req.params;
  const values = formatImagesForDB(req.editedImages, product_id);
  req.dbConnection.query(
    "insert into files (file_name, product_id, file_number, path) values ?",
    [values],
    (err) => {
      if (err) return editError(req, res, 500, "Couldn't save product images");
      next();
    },
  );
};

//deleting previous product images and inserting the updated ones
const replaceProductImages = (req, res, next) => {
  const { product_id } = req.params;
  req.dbConnection.query(
    "delete from files where product_id=?",
    [product_id],
    (err) => {
      if (err)
        return editError(
          req,
          res,
          500,
          "Couldn't delete previous product images",
        );
      insertEditedImages(req, res, next);
    },
  );
};

module.exports = {
  upload,
  prepareEditedProduct,
  replaceProductImages,
};

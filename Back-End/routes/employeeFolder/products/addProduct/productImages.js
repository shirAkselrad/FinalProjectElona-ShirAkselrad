//productImages.js
//responsible for uploading and saving product files in the productsFiles folder.
//also matches the uploaded files with their image details.

const path = require("path");
const multer = require("multer");

//the folder for saving product files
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

//set the file destination and file name
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

//set the upload storage
const upload = multer({ storage: storage });

//match each uploaded file with its image details
const matchFilesWithData = (req, res, next) => {
  req.filesAndData = req.files.map((file, index) => {
    return {
      file: file,
      file_name: req.body.images[index].file_name,
      file_number: req.body.images[index].file_number,
    };
  });

  next();
};

module.exports = { upload, matchFilesWithData };

// middleware/uploadMiddleware.js
const multer = require('multer');
const path = require('path');

// 1. Configure where to store files and how to name them
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Saves files into your local 'uploads' folder
  },
  filename: function (req, file, cb) {
    // Generates a unique filename: fieldname-timestamp.extension (e.g., image-1719999999999.jpg)
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  }
});

// 2. Filter files to ensure only images are allowed
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = /jpeg|jpg|png|webp/;
  const extname = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedFileTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files (.jpeg, .jpg, .png, .webp) are allowed!'));
  }
};

// 3. Initialize multer
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // Limit file size to 5MB
});

module.exports = upload;
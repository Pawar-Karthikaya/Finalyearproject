const multer = require('multer');
const path = require('path');

// Configure Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Save uploaded files to 'uploads/' folder
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${path.basename(file.originalname)}`); // Timestamp to ensure unique filenames
  },
});

// Set the Multer middleware
const upload = multer({ storage });

module.exports = upload;

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: './public/uploads/documents/',
  filename: (req, file, cb) => {
    cb(null, `doc-${Date.now()}-${file.originalname}`);
  }
});

const documentUpload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB for documents
  fileFilter: (req, file, cb) => {
    const fileTypes = /jpeg|jpg|png|gif|pdf/;
    const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = /image\/(jpeg|jpg|png|gif)|application\/pdf/.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb('Error: Only images (JPEG, JPG, PNG, GIF) and PDF files are allowed!');
    }
  }
});

module.exports = documentUpload;

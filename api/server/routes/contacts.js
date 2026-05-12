const express = require('express');
const multer = require('multer');
const path = require('path');
const ContactController = require('../controllers/ContactController');

const router = express.Router();

// Configure multer for CSV uploads
// Files are temporarily stored in /tmp or a dedicated uploads directory before processing
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '/tmp'); // Use /tmp for ephemeral storage during import
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '.csv');
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV files are allowed'));
    }
  }
});

// RESTful routes for Contacts
router.get('/', ContactController.getContacts);
router.get('/:id', ContactController.getContact);
router.post('/', ContactController.createContact);
router.put('/:id', ContactController.updateContact);
router.delete('/:id', ContactController.deleteContact);

// Bulk operations
router.post('/upload', upload.single('file'), ContactController.uploadCSV);

module.exports = router;

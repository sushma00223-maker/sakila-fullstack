const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');

// Image upload
router.post('/image', uploadController.uploadImage);

// Excel upload
router.post('/excel', uploadController.uploadExcel);

module.exports = router;

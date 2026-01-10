const express = require('express');
const router = express.Router();
const filmController = require('../controllers/filmController');

// Update film description
router.post('/:id/description', filmController.updateFilmDescription);

module.exports = router;

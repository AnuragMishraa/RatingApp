const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');

// Admin dashboard
router.get('/dashboard', auth('admin'), adminController.dashboard);

module.exports = router;
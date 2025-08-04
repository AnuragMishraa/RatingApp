const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

// Admin: Add user
router.post('/add', auth('admin'), userController.addUser);

// Admin: List users (with filters/sorting)
router.get('/list', auth('admin'), userController.listUsers);

// User: Update password
router.post('/update-password', auth(), userController.updatePassword);

module.exports = router;
const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const auth = require('../middleware/auth');

// Admin: Add store
router.post('/add', auth('admin'), storeController.addStore);

// Admin: List stores with filters/sorting
router.get('/admin-list', auth('admin'), storeController.adminListStores);

// All users: List/search stores
router.get('/list', auth(), storeController.listStores);

module.exports = router;
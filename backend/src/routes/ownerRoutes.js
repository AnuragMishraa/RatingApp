const express = require('express');
const router = express.Router();
const ownerController = require('../controllers/ownerController');
const auth = require('../middleware/auth');

// Owner dashboard
router.get('/dashboard', auth('owner'), ownerController.dashboard);

module.exports = router;
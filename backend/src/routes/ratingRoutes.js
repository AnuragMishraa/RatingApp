const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const auth = require('../middleware/auth');

// User: Submit or update rating
router.post('/submit', auth('user'), ratingController.submitOrUpdateRating);

// User: Get their rating for a store
router.get('/user/:storeId', auth('user'), ratingController.getUserRating);

// Store Owner: List users who rated their store
router.get('/store/:storeId/list', auth('owner'), ratingController.listStoreRatings);

// Store Owner: Get average rating of their store
router.get('/store/:storeId/average', auth('owner'), ratingController.getStoreAverageRating);

module.exports = router;
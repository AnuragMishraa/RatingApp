const Rating = require('../models/index').Rating;
const Store = require('../models/index').Store;
const User = require('../models/index').User;

// User: Submit or update rating for a store
exports.submitOrUpdateRating = async (req, res) => {
  try {
    const { storeId, value } = req.body;
    if (!storeId || !value) return res.status(400).json({ message: 'Store and rating required.' });
    if (value < 1 || value > 5) return res.status(400).json({ message: 'Rating must be 1-5.' });

    // Check if store exists
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found.' });

    // Check if user already rated this store
    let rating = await Rating.findOne({ where: { userId: req.user.id, storeId } });
    if (rating) {
      rating.value = value;
      await rating.save();
      return res.json({ message: 'Rating updated.' });
    } else {
      await Rating.create({ userId: req.user.id, storeId, value });
      return res.status(201).json({ message: 'Rating submitted.' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
};

// User: Get their rating for a store
exports.getUserRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const rating = await Rating.findOne({ where: { userId: req.user.id, storeId } });
    res.json(rating);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Store Owner: List users who rated their store
exports.listStoreRatings = async (req, res) => {
  try {
    const { storeId } = req.params;
    // Only allow if user is owner of this store (assuming Store has ownerId)
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found.' });
    // If you have ownerId in Store model, check here
    // if (store.ownerId !== req.user.id) return res.status(403).json({ message: 'Forbidden.' });

    const ratings = await Rating.findAll({
      where: { storeId },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }]
    });
    res.json(ratings);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Store Owner: Get average rating of their store
exports.getStoreAverageRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const store = await Store.findByPk(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found.' });

    const avg = await Rating.findOne({
      where: { storeId },
      attributes: [[Rating.sequelize.fn('AVG', Rating.sequelize.col('value')), 'average']]
    });
    res.json({ average: avg.dataValues.average });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
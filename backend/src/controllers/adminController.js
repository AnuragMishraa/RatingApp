const User = require('../models/index').User;
const Store = require('../models/index').Store;
const Rating = require('../models/index').Rating;

exports.dashboard = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
const Store = require('../models/index').Store;
const Rating = require('../models/index').Rating;
const User = require('../models/index').User;

// Owner: Dashboard - list users who rated their store and average rating
exports.dashboard = async (req, res) => {
  try {
    // Find stores owned by this owner
    const stores = await Store.findAll({ where: { ownerId: req.user.id } });
    const storeIds = stores.map(s => s.id);

    // If storeIds is empty, return early
    if (!stores || stores.length === 0 || !storeIds.length) {
      return res.json({ stores: [], ratings: [], averages: [] });
    }

    // Get ratings for these stores
    const ratings = await Rating.findAll({
      where: { storeId: storeIds },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }]
    });

    // Calculate average rating per store
    const averages = await Promise.all(stores.map(async store => {
      const avg = await Rating.findOne({
        where: { storeId: store.id },
        attributes: [[Rating.sequelize.fn('AVG', Rating.sequelize.col('value')), 'average']]
      });
      return { storeId: store.id, average: avg?.dataValues?.average || null };
    }));

    res.json({ stores, ratings, averages });
  } catch (err) {
    console.error(err); // Log the error for debugging
    res.status(500).json({ message: 'Server error.' });
  }
};
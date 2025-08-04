const Store = require('../models/index').Store;
const Rating = require('../models/index').Rating;
const User = require('../models/index').User;
const { Op } = require('sequelize');

// Admin: Add new store
exports.addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    if (name.length < 1 || name.length > 60) {
      return res.status(400).json({ message: 'Store name must be 1-60 characters.' });
    }
    if (address.length > 400) {
      return res.status(400).json({ message: 'Address max 400 characters.' });
    }
    const owner = await User.findOne({ where: { id: ownerId, role: 'owner' } });
    if (!owner) {
      return res.status(400).json({ message: 'Owner not found or not an owner role.' });
    }
    const existing = await Store.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered for a store.' });

    await Store.create({ name, email, address, ownerId });
    res.status(201).json({ message: 'Store created.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// List/search stores (for all users)
exports.listStores = async (req, res) => {
  try {
    const { name, address, sortBy = 'name', order = 'ASC' } = req.query;
    const where = {};
    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };

    // Get stores with average rating
    const stores = await Store.findAll({
      where,
      order: [[sortBy, order]],
      include: [{
        model: Rating,
        attributes: []
      }],
      attributes: {
        include: [
          [Store.sequelize.fn('AVG', Store.sequelize.col('Ratings.value')), 'averageRating']
        ]
      },
      group: ['Store.id']
    });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Admin: List stores with filters/sorting
exports.adminListStores = async (req, res) => {
  try {
    const { name, email, address, sortBy = 'name', order = 'ASC' } = req.query;
    const where = {};
    if (name) where.name = { [Op.iLike]: `%${name}%` };
    if (email) where.email = { [Op.iLike]: `%${email}%` };
    if (address) where.address = { [Op.iLike]: `%${address}%` };

    const stores = await Store.findAll({
      where,
      order: [[sortBy, order]],
      include: [{
        model: Rating,
        attributes: []
      }],
      attributes: {
        include: [
          [Store.sequelize.fn('AVG', Store.sequelize.col('Ratings.value')), 'averageRating']
        ]
      },
      group: ['Store.id']
    });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
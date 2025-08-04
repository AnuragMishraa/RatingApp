const bcrypt = require('bcryptjs');
const User = require('../models/index').User;

// Admin: Add new user (admin or normal)
exports.addUser = async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body;
    if (!['admin', 'user', 'owner'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role.' });
    }
    if (name.length < 20 || name.length > 60) {
      return res.status(400).json({ message: 'Name must be 20-60 characters.' });
    }
    if (address.length > 400) {
      return res.status(400).json({ message: 'Address max 400 characters.' });
    }
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered.' });

    const hash = await bcrypt.hash(password, 10);
    await User.create({ name, email, address, password: hash, role });
    res.status(201).json({ message: 'User created.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// Admin: List users with filters and sorting
exports.listUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy = 'name', order = 'ASC' } = req.query;
    const where = {};
    if (name) where.name = name;
    if (email) where.email = email;
    if (address) where.address = address;
    if (role) where.role = role;

    const users = await User.findAll({
      where,
      order: [[sortBy, order]],
      attributes: { exclude: ['password'] }
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// User: Update password
exports.updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) return res.status(400).json({ message: 'Old password incorrect.' });

    // Password validation
    const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;
    if (!regex.test(newPassword)) {
      return res.status(400).json({ message: 'New password does not meet requirements.' });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: 'Password updated.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
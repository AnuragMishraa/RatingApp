const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/index').User;
require('dotenv').config();

// Helper: Validate password
function isValidPassword(password) {
  // 8-16 chars, at least one uppercase, one special char
  const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;
  return regex.test(password);
}

// User Registration
exports.signup = async (req, res) => {
  try {
    const { name, email, address, password } = req.body;
    if (!isValidPassword(password)) {
      return res.status(400).json({ message: 'Password does not meet requirements.' });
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
    const user = await User.create({ name, email, address, password: hash, role: 'user' });
    res.status(201).json({ message: 'User registered successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// User Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials.' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials.' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};
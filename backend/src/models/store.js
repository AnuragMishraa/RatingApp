const { DataTypes } = require('sequelize');
const sequelize = require('../db');
const User = require('./user');

const Store = sequelize.define('Store', {
  name: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: { len: [1, 60] }
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: { isEmail: true }
  },
  address: {
    type: DataTypes.STRING(400),
    allowNull: false,
    validate: { len: [0, 400] }
  },
  ownerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  }
});

module.exports = Store;
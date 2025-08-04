const User = require('./user');
const Store = require('./store');
const Rating = require('./rating');

// Store belongs to User (owner)
Store.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });
User.hasMany(Store, { as: 'ownedStores', foreignKey: 'ownerId' });

// Rating associations
User.hasMany(Rating, { foreignKey: 'userId' });
Rating.belongsTo(User, { foreignKey: 'userId' });

Store.hasMany(Rating, { foreignKey: 'storeId' });
Rating.belongsTo(Store, { foreignKey: 'storeId' });

module.exports = { User, Store, Rating };
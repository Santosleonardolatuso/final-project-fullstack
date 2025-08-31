const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Product = sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 },
  description: { type: DataTypes.TEXT },
  userId: { type: DataTypes.INTEGER, allowNull: false }
}, {
  tableName: 'products',
  timestamps: true
});

Product.belongsTo(User, { foreignKey: 'userId', as: 'owner' });
User.hasMany(Product, { foreignKey: 'userId', as: 'products' });

module.exports = Product;

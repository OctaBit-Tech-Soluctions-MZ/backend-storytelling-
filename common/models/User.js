const { DataTypes } = require('sequelize');

const UserModel = {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, defaultValue: 'USER' },
  resetToken: { type: DataTypes.STRING, allowNull: true},
  resetTokenExpire: { type: DataTypes.DATE, allowNull: true},
};

module.exports = (sequelize) => sequelize.define('user', UserModel);
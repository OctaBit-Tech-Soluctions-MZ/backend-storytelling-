const { DataTypes } = require('sequelize');

const PresentationModel = {
    id : { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    name : { type: DataTypes.STRING, allowNull: false},
    description: { type: DataTypes.TEXT, allowNull: false},
    user_id: { type: DataTypes.INTEGER, allowNull: false},
};

module.exports = (sequelize) => sequelize.define('presentation', PresentationModel);
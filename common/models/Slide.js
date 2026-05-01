const { DataTypes } = require('sequelize');

const SlideModel = {
    id : { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    presentation_id : { type: DataTypes.INTEGER},
    order : { type: DataTypes.INTEGER, allowNulll: false},
    data : { type: DataTypes.JSON, allowNulll: false}
};
module.exports = (sequelize) => sequelize.define('slide', SlideModel);
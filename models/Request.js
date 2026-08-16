const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Request = sequelize.define('Request', {
  skillOffered: {
    type: DataTypes.STRING,
    allowNull: false
  },
  skillWanted: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'accepted', 'rejected', 'completed'),
    defaultValue: 'pending'
  },
  message: {
    type: DataTypes.TEXT,
    defaultValue: ''
  }
});

// Relations between User and Request
User.hasMany(Request, { as: 'sentRequests', foreignKey: 'senderId' });
User.hasMany(Request, { as: 'receivedRequests', foreignKey: 'receiverId' });
Request.belongsTo(User, { as: 'sender', foreignKey: 'senderId' });
Request.belongsTo(User, { as: 'receiver', foreignKey: 'receiverId' });

module.exports = Request;

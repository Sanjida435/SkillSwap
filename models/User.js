const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  bio: {
    type: DataTypes.TEXT,
    defaultValue: ''
  },
  // Stored as JSON strings since MySQL doesn't support native arrays
  skillsOffered: {
    type: DataTypes.TEXT,
    defaultValue: '[]'
  },
  skillsWanted: {
    type: DataTypes.TEXT,
    defaultValue: '[]'
  }
});

module.exports = User;

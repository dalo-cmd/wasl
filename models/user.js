import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const userSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  email: {
    type: DataTypes.TEXT,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  role: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: 'student'
  }
};

const User = sequelize.define('users', userSchema, {
  timestamps: true,
  freezeTableName: true
});

export default User;

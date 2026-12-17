import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const registrationSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  event_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  status: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: 'registered'
  }
};

const Registration = sequelize.define('registrations', registrationSchema, {
  timestamps: true,
  freezeTableName: true
});

export default Registration;

import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const eventSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  date: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  location: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  category: {
    type: DataTypes.TEXT,
    allowNull: false,
    defaultValue: 'other'
  },
  image: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  club_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
};

const Event = sequelize.define('events', eventSchema, {
  timestamps: true,
  freezeTableName: true
});

export default Event;

import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const clubSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  leader_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
};

const Club = sequelize.define('clubs', clubSchema, {
  timestamps: true,
  freezeTableName: true
});

export default Club;

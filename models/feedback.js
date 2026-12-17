import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './user.js';

const Feedback = sequelize.define('feedback', {
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 1, max: 5 }
    },
    comment: { type: DataTypes.TEXT, allowNull: false }
}, { freezeTableName: true });

Feedback.belongsTo(User, { foreignKey: 'user_id', as: 'author', onDelete: 'CASCADE' });

export default Feedback;

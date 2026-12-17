import sequelize from '../config/database.js';
import User from './user.js';
import Club from './club.js';
import Event from './event.js';
import Registration from './registration.js';
import Feedback from './feedback.js';

Club.belongsTo(User, { foreignKey: 'leader_id' });
Event.belongsTo(Club, { foreignKey: 'club_id' });
Registration.belongsTo(User, { foreignKey: 'user_id' });
Registration.belongsTo(Event, { foreignKey: 'event_id' });

await Feedback.sync();

export { sequelize, User, Club, Event, Registration, Feedback };
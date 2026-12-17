import { Transaction } from 'sequelize';
import { sequelize, Event, Registration, User } from '../models/index.js';

const findStudentRegistrations = (userId) => Registration.findAll({
    where: { user_id: userId },
    include: [{ model: Event }],
    order: [['createdAt', 'DESC']]
});

export const showProfile = async (req, res) => {
    const user = await User.findOne({
        where: { id: req.session.user.id },
        attributes: ['id', 'name', 'email']
    });
    if (!user) {
        return res.status(404).render('error', { message: 'لا يوجد حساب بهذا الرقم.' });
    }

    const registrations = await findStudentRegistrations(user.id);
    res.render('student/profile', { user, registrations, favorites: [] });
};

export const showRegistrations = async (req, res) => {
    const registrations = await findStudentRegistrations(req.session.user.id);
    res.render('student/myRegistrations', { registrations });
};

export const registerForEvent = async (req, res) => {
    if (req.session.user.role !== 'student') {
        return res.status(403).render('error', { message: 'التسجيل في الفعاليات متاح لحسابات الطلاب.' });
    }
    const eventId = Number(req.params.id);
    if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(eventId) || eventId < 1) {
        return res.status(404).render('error', { message: 'الفعالية غير موجودة.' });
    }

    const found = await sequelize.transaction({ type: Transaction.TYPES.IMMEDIATE }, async (transaction) => {
        const event = await Event.findOne({ where: { id: eventId }, transaction });
        if (!event) return false;

        const where = { user_id: req.session.user.id, event_id: event.id };
        const registration = await Registration.findOne({ where, transaction });
        if (!registration) await Registration.create(where, { transaction });
        return true;
    });

    if (!found) return res.status(404).render('error', { message: 'الفعالية غير موجودة.' });
    res.redirect(303, '/events/' + eventId + '?registered=1');
};

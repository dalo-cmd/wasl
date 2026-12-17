import { Club, Event, Registration, User, Feedback } from '../models/index.js';

export const showDashboard = async (req, res) => {
    const [eventCount, studentCount, registrationCount, events, registrations, feedbacks] = await Promise.all([
        Event.count(),
        User.count({ where: { role: 'student' } }),
        Registration.count(),
        Event.findAll({
            include: [{ model: Club, attributes: ['id', 'name'] }],
            order: [['date', 'ASC'], ['id', 'ASC']]
        }),
        Registration.findAll({
            include: [
                { model: User, attributes: ['id', 'name'] },
                { model: Event, attributes: ['id', 'title'] }
            ],
            order: [['createdAt', 'DESC'], ['id', 'DESC']],
            limit: 5
        }),
        Feedback.findAll({
            include: [{ model: User, as: 'author', attributes: ['name'] }],
            order: [['createdAt', 'DESC'], ['id', 'DESC']]
        })
    ]);

    const feedbackCount = feedbacks.length;
    const rating = feedbackCount
        ? feedbacks.reduce((total, item) => total + item.rating, 0) / feedbackCount
        : null;

    res.render('admin/dashboard', {
        admin: req.session.user,
        stats: { events: eventCount, students: studentCount, registrations: registrationCount, rating, feedbackCount },
        events,
        registrations,
        feedbacks
    });
};

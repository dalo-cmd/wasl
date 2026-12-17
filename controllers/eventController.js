import { ForeignKeyConstraintError, Op, Transaction } from 'sequelize';
import { sequelize, Club, Event, Registration } from '../models/index.js';

const clubInclude = { model: Club, attributes: ['id', 'name'] };
const eventOrder = [['date', 'ASC'], ['id', 'ASC']];
const categories = new Map([
    ['technical', 'التقنية'], ['sports', 'الرياضية'],
    ['volunteer', 'التطوعية'], ['professional', 'المهنية'],
    ['art', 'الفنية'], ['other', 'أخرى']
]);
const clean = (value) => typeof value === 'string' ? value.trim() : '';
const validId = (value) => /^\d+$/.test(value ?? '') && Number.isSafeInteger(Number(value)) && Number(value) > 0;

const eventQuery = (query) => {
    const q = clean(query.q).slice(0, 120);
    const club = clean(query.club);
    const where = {};

    if (q) {
        where[Op.or] = ['title', 'description', 'location'].map((field) => (
            sequelize.where(sequelize.fn('instr', sequelize.fn('lower', sequelize.col('events.' + field)), q.toLowerCase()), { [Op.gt]: 0 })
        ));
    }
    if (validId(club)) where.club_id = Number(club);

    return { q, club: validId(club) ? club : '', where };
};

const findEvent = (id) => validId(id)
    ? Event.findOne({ where: { id }, include: [clubInclude] })
    : null;
const findClubs = () => Club.findAll({ attributes: ['id', 'name'], order: [['name', 'ASC']] });
const missingEvent = (res) => res.status(404).render('error', { message: 'الفعالية غير موجودة.' });

export const listEvents = async (req, res) => {
    const { q, club, where } = eventQuery(req.query);
    const pref = res.locals.pref;
    const category = categories.has(pref) ? pref : 'all';
    if (category !== 'all') where.category = category;
    const [events, clubs] = await Promise.all([
        Event.findAll({ where, include: [clubInclude], order: eventOrder }),
        findClubs()
    ]);

    res.render('index', {
        events, clubs, q, club,
        categories,
        category,
        isLoggedIn: Boolean(req.session?.user),
        feedbackToken: req.session.user ? res.locals.getEventFormToken(req) : '',
        feedbackSaved: req.query.feedback === 'saved' && Boolean(req.session.user)
    });
};

export const listEventsJson = async (req, res) => {
    const { where } = eventQuery(req.query);
    const events = await Event.findAll({
        where,
        attributes: ['id', 'title', 'description', 'date', 'location', 'club_id', 'category', 'image'],
        include: [clubInclude],
        order: eventOrder
    });

    res.set('Cache-Control', 'no-cache');
    res.json(events);
};

export const showEvent = async (req, res) => {
    const event = await findEvent(req.params.id);
    if (!event) return missingEvent(res);

    const user = req.session.user;
    const canRegister = user?.role === 'student' && Number.isSafeInteger(Number(user.id)) && Number(user.id) > 0;
    const registration = canRegister
        ? await Registration.findOne({ where: { event_id: event.id, user_id: user.id } })
        : null;

    res.render('events/dataanalysis', {
        event,
        categoryLabel: categories.get(event.category),
        isLoggedIn: Boolean(user),
        canRegister,
        registration,
        registeredNow: Boolean(registration) && req.query.registered === '1',
        token: canRegister && !registration ? res.locals.getEventFormToken(req) : ''
    });
};

export const showDataAnalysis = async (req, res) => {
    const event = await Event.findOne({ where: { title: 'ورشة تحليل البيانات' } });
    if (!event) return missingEvent(res);
    res.redirect('/events/' + event.id);
};

const renderManagedEvents = async (req, res, status = 200, message = '') => {
    const events = await Event.findAll({ include: [clubInclude], order: eventOrder });
    return res.status(status).render('admin/events', {
        events,
        token: res.locals.getEventFormToken(req),
        message
    });
};

export const listManagedEvents = (req, res) => {
    const messages = {
        created: 'تمت إضافة الفعالية.',
        updated: 'تم حفظ التعديلات.',
        deleted: 'تم حذف الفعالية.'
    };
    const notice = req.query.notice;
    return renderManagedEvents(req, res, 200, typeof notice === 'string' && Object.hasOwn(messages, notice) ? messages[notice] : '');
};

const renderForm = async (req, res, event, status = 200, errors = []) => {
    const clubs = await findClubs();
    return res.status(status).render('admin/eventForm', {
        event, clubs, errors, categories, token: res.locals.getEventFormToken(req)
    });
};

const eventFields = (body) => ({
    title: clean(body?.title),
    description: clean(body?.description),
    date: clean(body?.date),
    location: clean(body?.location),
    club_id: clean(body?.club_id),
    category: clean(body?.category) || 'other'
});

const validateEvent = async (event) => {
    const errors = [];
    if (!event.title || event.title.length > 120) errors.push('أدخلي اسم فعالية بطول لا يتجاوز 120 حرفًا.');

    const parsedDate = new Date(event.date + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(event.date) || Number.isNaN(parsedDate.getTime())
        || parsedDate.toISOString().slice(0, 10) !== event.date) {
        errors.push('أدخلي تاريخًا صحيحًا.');
    }

    if (!categories.has(event.category)) errors.push('اختاري تصنيفًا من القائمة.');
    if (event.description.length > 2000) errors.push('اختصري الوصف إلى 2000 حرف أو أقل.');
    if (event.location.length > 120) errors.push('اختصري اسم الموقع إلى 120 حرفًا أو أقل.');
    if (!validId(event.club_id) || !await Club.findOne({ where: { id: event.club_id } })) {
        errors.push('اختاري ناديًا موجودًا في القائمة.');
    }
    return errors;
};

const eventImage = (body, previousImage = null) => {
    const image = clean(body?.image);
    if (!image) return body?.removeImage === '1' ? null : previousImage;
    if (image.length > 60000 || !/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(image)) {
        return undefined;
    }
    return image;
};

export const showNewEvent = (req, res) => renderForm(req, res, {});

export const createEvent = async (req, res) => {
    const event = eventFields(req.body);
    const errors = await validateEvent(event);
    event.image = eventImage(req.body);
    if (event.image === undefined) errors.push('تعذر حفظ الصورة. اختاري صورة أخرى.');
    if (errors.length) return renderForm(req, res, event, 422, errors);

    try {
        await Event.create(event);
    } catch (error) {
        if (!(error instanceof ForeignKeyConstraintError)) throw error;
        return renderForm(req, res, event, 422, ['النادي المحدد لم يعد متاحًا. اختاري ناديًا آخر.']);
    }
    res.redirect(303, '/admin/events?notice=created');
};

export const showEditEvent = async (req, res) => {
    const event = await findEvent(req.params.id);
    if (!event) return missingEvent(res);
    return renderForm(req, res, event);
};

export const updateEvent = async (req, res) => {
    const { id } = req.params;
    const current = await findEvent(id);
    if (!current) return missingEvent(res);

    const event = eventFields(req.body);
    const errors = await validateEvent(event);
    event.image = eventImage(req.body, current.image);
    if (event.image === undefined) errors.push('تعذر حفظ الصورة. اختاري صورة أخرى.');
    if (errors.length) return renderForm(req, res, { ...event, id }, 422, errors);

    const [updated] = await Event.update(event, { where: { id } });
    if (!updated) return missingEvent(res);
    res.redirect(303, '/admin/events?notice=updated');
};

export const deleteEvent = async (req, res) => {
    const { id } = req.params;
    if (!validId(id)) return missingEvent(res);

    const result = await sequelize.transaction({ type: Transaction.TYPES.IMMEDIATE }, async (transaction) => {
        const registrations = await Registration.count({ where: { event_id: id }, transaction });
        if (registrations) return 'hasRegistrations';
        return Event.destroy({ where: { id }, transaction });
    });

    if (result === 'hasRegistrations') {
        return renderManagedEvents(req, res, 409, 'لا يمكن حذف فعالية فيها تسجيلات طلابية.');
    }
    if (!result) return missingEvent(res);
    res.redirect(303, '/admin/events?notice=deleted');
};

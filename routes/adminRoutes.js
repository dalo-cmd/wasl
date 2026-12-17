import { Router } from 'express';
import {
    listManagedEvents, showNewEvent, createEvent,
    showEditEvent, updateEvent, deleteEvent
} from '../controllers/eventController.js';
import { showDashboard } from '../controllers/adminController.js';

export default ({ checkAdmin, checkFormToken, formToken }) => {
    const router = Router();

    router.use(checkAdmin);
    router.use((req, res, next) => {
        res.locals.getEventFormToken = formToken;
        next();
    });
    router.get('/dashboard', showDashboard);
    router.get('/feedback', (req, res) => res.redirect('/admin/dashboard#feedback'));
    router.get('/events', listManagedEvents);
    router.get('/events/new', showNewEvent);
    router.post('/events', checkFormToken, createEvent);
    router.get('/events/:id/edit', showEditEvent);
    router.post('/events/:id/update', checkFormToken, updateEvent);
    router.post('/events/:id/delete', checkFormToken, deleteEvent);

    return router;
};

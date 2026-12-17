import { Router } from 'express';
import { listEvents, showEvent, showDataAnalysis } from '../controllers/eventController.js';
import { registerForEvent } from '../controllers/studentController.js';
import { submitFeedback } from '../controllers/feedbackController.js';

export default ({ checkLogin, checkFormToken, formToken }) => {
    const router = Router();

    const prepareEventForms = (req, res, next) => {
        res.locals.getEventFormToken = formToken;
        next();
    };
    router.get('/', prepareEventForms, listEvents);
    router.get('/events/dataanalysis', showDataAnalysis);
    router.get('/events/:id', prepareEventForms, showEvent);
    router.post('/feedback', checkLogin, checkFormToken, submitFeedback);
    router.post('/events/:id/register', checkLogin, checkFormToken, registerForEvent);

    return router;
};

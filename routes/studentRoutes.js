import { Router } from 'express';
import { showProfile, showRegistrations } from '../controllers/studentController.js';

export default ({ checkLogin }) => {
    const router = Router();

    router.use(checkLogin);
    router.get('/profile', showProfile);
    router.get('/registrations', showRegistrations);

    return router;
};

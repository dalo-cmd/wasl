import { Router } from 'express';
import { listEventsJson } from '../controllers/eventController.js';

const router = Router();

router.get('/events', listEventsJson);

export default router;

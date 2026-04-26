import express from 'express';
import { showAlerts } from '../controllers/alertController.js';

const router = express.Router();

router.get('/', showAlerts);

export default router;
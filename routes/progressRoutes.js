import express from 'express';
import { getProgressHistory } from '../controllers/progressController.js';

const router = express.Router();

router.get('/', getProgressHistory);

export default router;
import express from 'express';
import { addSkill } from '../controllers/skillController.js';

const router = express.Router();

router.post('/add', addSkill);

export default router;
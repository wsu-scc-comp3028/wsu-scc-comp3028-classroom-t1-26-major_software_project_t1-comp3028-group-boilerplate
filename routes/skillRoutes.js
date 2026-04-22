import express from 'express';
import { addSkill, updateSkill } from '../controllers/skillController.js';

const router = express.Router();

router.post('/add', addSkill);

router.put('/update', updateSkill);

export default router;
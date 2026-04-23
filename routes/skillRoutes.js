import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { addSkill, getSkills } from '../controllers/skillController.js';

const router = express.Router();

router.post('/', authMiddleware, addSkill);
router.get('/', authMiddleware, getSkills);

export default router;
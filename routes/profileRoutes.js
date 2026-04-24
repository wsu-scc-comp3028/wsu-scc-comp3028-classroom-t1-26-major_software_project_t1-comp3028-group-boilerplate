import express from 'express';
import * as profileController from '../controllers/profileController.js';

const router = express.Router();

router.get('/profile', profileController.getProfile);
router.get('/profile/edit', profileController.getEditProfile);

export default router;
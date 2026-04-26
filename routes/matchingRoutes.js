import express from 'express';
import * as matchingController from '../controllers/matchingController.js';

const router = express.Router();

router.get('/opportunities', matchingController.getOpportunities);

export default router;
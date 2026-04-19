import express from 'express';
import * as opportunityController from '../controllers/opportunityController.js';

export const opportunityRouter = express.Router();

// REQ-01: Browse all opportunities with pagination
opportunityRouter.get('/', opportunityController.browse);
import express from 'express';
import * as opportunityController from '../controllers/opportunityController.js';

export const opportunityRouter = express.Router();

// REQ-01: Browse all opportunities with pagination
opportunityRouter.get('/', opportunityController.browse);

// REQ-02: Search opportunities by keyword
opportunityRouter.get('/search', opportunityController.search);

// REQ-03: Filter opportunities by type, location and deadline
opportunityRouter.get('/filter', opportunityController.filter);

// REQ-04: View full details of a single opportunity
opportunityRouter.get('/:id', opportunityController.detail);
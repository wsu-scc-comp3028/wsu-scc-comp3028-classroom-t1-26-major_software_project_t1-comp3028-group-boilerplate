import express from 'express';
import * as opportunity from '../controllers/opportunity.js';

export const opportunityRouter = express.Router();

opportunityRouter.get('/discover', opportunity.discoverPage);
opportunityRouter.get('/details/:id', opportunity.detailsPage);
opportunityRouter.get('/api/search', opportunity.searchOpportunities);
opportunityRouter.get('/api/filter', opportunity.filterOpportunities);
opportunityRouter.get('/api/opportunities/:id', opportunity.getOpportunityById);

import express from 'express';
import * as discovery from '../controllers/discovery.js';

export const discoveryRouter = express.Router()

// Below are all the routes for the home
homeRouter.get('/', discovery.index);





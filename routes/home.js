import express from 'express';
import * as home from '../controllers/home.js';

export const homeRouter = express.Router()

// Below are all the routes for the home
homeRouter.get('/', home.index);

homeRouter.get('/dashboard', (req, res) => {
  console.log("HIT DASHBOARD");
  res.send("DASHBOARD WORKS");
});


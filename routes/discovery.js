import express from 'express';

export const discoveryRouter = express.Router();

discoveryRouter.get('/discovery', (req, res) => {
  res.render('discovery');
});
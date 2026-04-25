import express from 'express';
import * as auth from '../controllers/auth.js';

export const authRouter = express.Router();

authRouter.get('/login', auth.getLogin);
authRouter.post('/login', auth.login);
authRouter.get('/signup', auth.getSignup);
authRouter.post('/signup', auth.signup);
authRouter.post('/logout', auth.logout);
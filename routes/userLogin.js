import express from 'express';
import * as userLogin from '../controllers/userLogin.js';

export const userLoginRouter = express.Router();

userLoginRouter.get('/login', userLogin.showLoginPage);
userLoginRouter.post('/login', userLogin.loginUser);
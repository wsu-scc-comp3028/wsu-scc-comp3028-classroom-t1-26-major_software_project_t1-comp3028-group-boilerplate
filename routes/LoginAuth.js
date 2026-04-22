import express from 'express';
import * as authLogin from '../controllers/AuthController.js';

const router = express.Router()

// Below are all the routes for the career advisor dashboard
router.get('/', authLogin.loginPage);

export default router;

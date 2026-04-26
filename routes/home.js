import express from 'express';
import * as home from '../controllers/home.js';



export const homeRouter = express.Router()

// Below are all the routes for the home
homeRouter.get('/', home.index);


homeRouter.get('/skillsStudent', (req, res) => {
    res.render('skillListStudentView');
});
homeRouter.get('/certificateStudent', (req, res) => {
    res.render('certificateListStudentView');
});
homeRouter.get('/certificateAdvisor', (req, res) => {
    res.render('certificateListAdvisorView');
});
homeRouter.get('/profile', (req, res) => {
    res.render('skillListStudentView');
});


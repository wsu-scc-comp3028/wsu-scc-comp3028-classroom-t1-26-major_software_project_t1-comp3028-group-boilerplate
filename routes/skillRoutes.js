import express from 'express';
import * as skillController from '../controllers/skillController.js';
import authMiddleware, { requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

//All routes here require login 
router.use(authMiddleware);

//All routes here require student role 
router.use(requireRole(['student']));

//Display all skills 
router.get('/', skillController.index);

//Display add skill page 
router.get('/add', skillController.showAdd); 

//Handle add skill form submission 
router.post('/add', skillController.add);

//Display edit skill page 
router.get('/:skillID/edit', skillController.showEdit); 

//Handle edit skill form submission 
router.post('/:skillID/edit', skillController.edit);

//Handle delete skill 
router.post('/:skillID/delete', skillController.deleteSkill);

export default router;
import { getDashboardData } from './analyticsService.js';

export async function dashboard(req, res, next) {
    try {
        const studentId = 1;
        const selectedCategory = req.query.category ?? null;

        const data = await getDashboardData(studentId, selectedCategory);

        console.log('USER:', data.user);
        console.log('SKILLS:', data.skills);
        console.log('READINESS:', data.readinessScore);

        if (!data.user) {
            return res.status(404).render('error', {
                title: 'Not Found',
                message: 'Student not found.',
            });
        }

        res.render('dashboard', {
            title: 'Skill Progress Dashboard',
            ...data,
        });
    } catch (err) {
        console.log('ERROR:', err);
        next(err);
    }
}
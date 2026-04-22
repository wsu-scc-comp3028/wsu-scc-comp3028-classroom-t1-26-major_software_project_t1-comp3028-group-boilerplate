import request from 'supertest';
import { app } from '../app.js';
import { skills } from '../models/skillModel.js';
import { progressHistory } from '../models/progressModel.js';

describe('Progress History API', () => {
  beforeEach(() => {
    skills.length = 0;
    progressHistory.length = 0;
  });

  test('should store progress history when a skill is updated', async () => {
    await request(app)
      .post('/api/skills/add')
      .send({
        user_id: 1,
        skill_name: 'Java',
        level: 'Beginner'
      });

    await request(app)
      .put('/api/skills/update')
      .send({
        user_id: 1,
        skill_name: 'Java',
        level: 'Advanced'
      });

    const res = await request(app).get('/api/progress');

    expect(res.statusCode).toBe(200);
    expect(res.body.history.length).toBe(1);
    expect(res.body.history[0].old_level).toBe('Beginner');
    expect(res.body.history[0].new_level).toBe('Advanced');
  });
});
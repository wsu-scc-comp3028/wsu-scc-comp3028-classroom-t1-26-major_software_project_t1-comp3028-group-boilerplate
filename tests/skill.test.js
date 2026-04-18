import request from 'supertest';
import { app } from '../app.js';

describe('Skill API', () => {

  test('should add a skill', async () => {
    const res = await request(app)
      .post('/api/skills/add')
      .send({
        user_id: 1,
        skill_name: 'Java',
        level: 'Beginner'
      });

    expect(res.statusCode).toBe(201);
  });

  test('should not allow duplicate skill', async () => {
    await request(app)
      .post('/api/skills/add')
      .send({
        user_id: 1,
        skill_name: 'Python',
        level: 'Beginner'
      });

    const res = await request(app)
      .post('/api/skills/add')
      .send({
        user_id: 1,
        skill_name: 'Python',
        level: 'Beginner'
      });

    expect(res.statusCode).toBe(400);
  });

});
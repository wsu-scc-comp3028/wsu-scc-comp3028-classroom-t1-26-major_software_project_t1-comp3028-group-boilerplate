import request from 'supertest';
import { app } from '../app.js';
import { skills } from '../models/skillModel.js';

describe('Skill API', () => {

  beforeEach(() => {
    skills.length = 0; 
  });

  test('should add a skill', async () => {
    const res = await request(app)
      .post('/api/skills/add')
      .send({
        user_id: 1,
        skill_name: 'Java',
        level: 'Beginner'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('Skill added successfully');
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
    expect(res.body.message).toBe('Skill already exists for this user');
  });

});
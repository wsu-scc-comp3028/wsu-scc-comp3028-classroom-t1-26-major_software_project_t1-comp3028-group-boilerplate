import request from 'supertest';
import { app } from '../app.js';
import { skills } from '../models/skillModel.js';
import { progressHistory } from '../models/progressModel.js';

describe('REQ2 and REQ3 Skill API', () => {
  beforeEach(() => {
    skills.length = 0;
    progressHistory.length = 0;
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
    expect(res.body.message).toBe('Skill already exists');
  });

  test('should update skill level', async () => {
    await request(app)
      .post('/api/skills/add')
      .send({
        user_id: 1,
        skill_name: 'C++',
        level: 'Beginner'
      });

    const res = await request(app)
      .put('/api/skills/update')
      .send({
        user_id: 1,
        skill_name: 'C++',
        level: 'Advanced'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Skill updated successfully');
    expect(res.body.skill.level).toBe('Advanced');
  });

  test('should return 404 when updating missing skill', async () => {
    const res = await request(app)
      .put('/api/skills/update')
      .send({
        user_id: 1,
        skill_name: 'MissingSkill',
        level: 'Advanced'
      });

    expect(res.statusCode).toBe(404);
    expect(res.body.message).toBe('Skill not found');
  });
});
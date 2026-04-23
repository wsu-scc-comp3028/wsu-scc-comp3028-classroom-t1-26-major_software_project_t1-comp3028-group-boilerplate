import request from 'supertest';
import { app } from '../app.js';
import { skills } from '../models/skillModel.js';

describe('REQ2 Add Skill', () => {
  beforeEach(() => {
    skills.length = 0;
  });

  test('should add skill successfully with valid data', async () => {
    const res = await request(app)
      .post('/api/skills')
      .set('Authorization', 'test-user-1')
      .send({
        skillName: 'JavaScript',
        level: 'Intermediate',
        category: 'Programming'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('Skill added successfully');
    expect(res.body.skill.skillName).toBe('JavaScript');
    expect(res.body.skill.level).toBe('Intermediate');
    expect(res.body.skill.category).toBe('Programming');
  });

  test('should return error if required fields are missing', async () => {
    const res = await request(app)
      .post('/api/skills')
      .set('Authorization', 'test-user-1')
      .send({
        skillName: '',
        level: ''
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Skill name and level are required');
  });

  test('should return error for invalid skill level', async () => {
    const res = await request(app)
      .post('/api/skills')
      .set('Authorization', 'test-user-1')
      .send({
        skillName: 'Python',
        level: 'Expert'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Invalid skill level');
  });

  test('should return access denied if no token is provided', async () => {
    const res = await request(app)
      .post('/api/skills')
      .send({
        skillName: 'Node.js',
        level: 'Advanced'
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe('Access denied');
  });

  test('should get skills successfully for a user', async () => {
    await request(app)
      .post('/api/skills')
      .set('Authorization', 'test-user-1')
      .send({
        skillName: 'HTML',
        level: 'Beginner',
        category: 'Frontend'
      });

    const res = await request(app)
      .get('/api/skills')
      .set('Authorization', 'test-user-1');

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Skills retrieved successfully');
    expect(res.body.skills.length).toBe(1);
    expect(res.body.skills[0].skillName).toBe('HTML');
  });
});
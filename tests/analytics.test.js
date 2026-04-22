import request from 'supertest';
import { app } from '../app.js';
import { skills } from '../models/skillModel.js';

describe('REQ4 Analytics API', () => {
  beforeEach(() => {
    skills.length = 0;
    skills.push(
      { id: 1, user_id: 1, skill_name: 'Java', level: 'Beginner' },
      { id: 2, user_id: 1, skill_name: 'Python', level: 'Intermediate' },
      { id: 3, user_id: 1, skill_name: 'C++', level: 'Advanced' }
    );
  });

  test('should return analytics data', async () => {
    const res = await request(app).get('/api/analytics');

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Analytics fetched successfully');
    expect(res.body.analytics.totalSkills).toBe(3);
    expect(res.body.analytics.beginner).toBe(1);
    expect(res.body.analytics.intermediate).toBe(1);
    expect(res.body.analytics.advanced).toBe(1);
  });
});
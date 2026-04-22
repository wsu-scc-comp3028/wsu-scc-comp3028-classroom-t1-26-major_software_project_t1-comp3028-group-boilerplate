import request from 'supertest';
import { app } from '../app.js';
import { users } from '../models/userModel.js';

describe('REQ1 Create Profile', () => {
  beforeEach(() => {
    users.length = 0;
  });

  test('should create a profile with valid data', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({
        name: 'Sukhman',
        email: 'sukhman@test.com',
        password: '123456'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User created successfully');
    expect(res.body.user.email).toBe('sukhman@test.com');
  });

  test('should return error if fields are empty', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({
        email: 'missing@test.com'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('All fields are required');
  });

  test('should not allow duplicate email', async () => {
    await request(app)
      .post('/api/users/register')
      .send({
        name: 'User One',
        email: 'duplicate@test.com',
        password: '123456'
      });

    const res = await request(app)
      .post('/api/users/register')
      .send({
        name: 'User Two',
        email: 'duplicate@test.com',
        password: 'abcdef'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Email already exists');
  });
});
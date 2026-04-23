import request from 'supertest';
import { app } from '../app.js';
import { users } from '../models/userModel.js';

describe('REQ1 Create Profile', () => {
  beforeEach(() => {
    users.length = 0;
  });

  test('should create profile successfully with valid data', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({
        name: 'Sukhman Kaur',
        email: 'sukhman@test.com',
        password: '1234567'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User created successfully');
    expect(res.body.user.name).toBe('Sukhman Kaur');
    expect(res.body.user.email).toBe('sukhman@test.com');
  });

  test('should return error if fields are missing', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({
        name: '',
        email: '',
        password: ''
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('All fields are required');
  });

  test('should return error for invalid email format', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({
        name: 'Sukhman Kaur',
        email: 'sukhmantest.com',
        password: '1234567'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Invalid email format');
  });

  test('should return error if password is less than 6 characters', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({
        name: 'Sukhman Kaur',
        email: 'sukhman@test.com',
        password: '1234567'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Password must be at least 6 characters');
  });

  test('should not allow duplicate email', async () => {
    await request(app)
      .post('/api/users/register')
      .send({
        name: 'Sukhman Kaur',
        email: 'duplicate@test.com',
        password: '1234567'
      });

    const res = await request(app)
      .post('/api/users/register')
      .send({
        name: 'Another User',
        email: 'duplicate@test.com',
        password: 'abcdefg'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Email already exists');
  });
});
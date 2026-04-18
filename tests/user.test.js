const request = require('supertest');
const app = require('../app');

describe('User API', () => {

    test('should create a new user', async () => {
        const res = await request(app)
            .post('/api/users/register')
            .send({
                name: "Test User",
                email: "test1@email.com",
                password: "123456"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.user.email).toBe("test1@email.com");
    });

    test('should not allow duplicate email', async () => {
        await request(app)
            .post('/api/users/register')
            .send({
                name: "Test User",
                email: "duplicate@email.com",
                password: "123456"
            });

        const res = await request(app)
            .post('/api/users/register')
            .send({
                name: "Test User2",
                email: "duplicate@email.com",
                password: "123456"
            });

        expect(res.statusCode).toBe(400);
    });

    test('should fail if fields missing', async () => {
        const res = await request(app)
            .post('/api/users/register')
            .send({
                email: "noName@email.com"
            });

        expect(res.statusCode).toBe(400);
    });

});
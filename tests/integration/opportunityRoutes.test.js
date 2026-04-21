// tests/integration/opportunityRoutes.test.js
// Integration tests for REQ-01 and REQ-02

import request from 'supertest';
import { app, runningServer } from '../../app.js';

// ─── REQ-01: Browse Opportunities ────────────────────────────────────────────

describe('REQ-01: Browse Opportunities - Integration Tests', () => {

    test('AC1: GET /opportunities should return status 200', async () => {
        const response = await request(app).get('/opportunities');
        expect(response.status).toBe(200);
    });

    test('AC1: GET /opportunities should return HTML content', async () => {
        const response = await request(app).get('/opportunities');
        expect(response.headers['content-type']).toMatch(/html/);
    });

    test('AC2: GET /opportunities?page=2 should return status 200', async () => {
        const response = await request(app).get('/opportunities?page=2');
        expect(response.status).toBe(200);
    });

    test('AC2: GET /opportunities with no page query should return status 200', async () => {
        const response = await request(app).get('/opportunities');
        expect(response.status).toBe(200);
    });

    test('AC3: GET /opportunities?page=999 should still return status 200', async () => {
        const response = await request(app).get('/opportunities?page=999');
        expect(response.status).toBe(200);
    });

});

// ─── REQ-02: Search Opportunities ────────────────────────────────────────────

describe('REQ-02: Search Opportunities - Integration Tests', () => {

    test('AC1: GET /opportunities/search?keyword=internship should return 200', async () => {
        const response = await request(app).get('/opportunities/search?keyword=internship');
        expect(response.status).toBe(200);
    });

    test('AC1: GET /opportunities/search?keyword=Canva should return 200', async () => {
        const response = await request(app).get('/opportunities/search?keyword=Canva');
        expect(response.status).toBe(200);
    });

    test('AC2: GET /opportunities/search?keyword=xyznotfound should return 200', async () => {
        const response = await request(app).get('/opportunities/search?keyword=xyznotfound');
        expect(response.status).toBe(200);
    });

    test('AC2: no results page should still return HTML', async () => {
        const response = await request(app).get('/opportunities/search?keyword=xyznotfound');
        expect(response.headers['content-type']).toMatch(/html/);
    });

    test('AC3: GET /opportunities/search?keyword= should return 200', async () => {
        const response = await request(app).get('/opportunities/search?keyword=');
        expect(response.status).toBe(200);
    });

});

// Close server after all tests
afterAll((done) => {
    runningServer.close(done);
});
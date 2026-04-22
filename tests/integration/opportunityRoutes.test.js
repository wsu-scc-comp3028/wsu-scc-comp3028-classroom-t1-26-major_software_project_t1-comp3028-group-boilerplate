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

// ─── REQ-03: Filter Opportunities ────────────────────────────────────────────

describe('REQ-03: Filter Opportunities - Integration Tests', () => {

    test('AC1: GET /opportunities/filter?type=Internship should return 200', async () => {
        const response = await request(app).get('/opportunities/filter?type=Internship');
        expect(response.status).toBe(200);
    });

    test('AC1: GET /opportunities/filter?type=Workshop should return 200', async () => {
        const response = await request(app).get('/opportunities/filter?type=Workshop');
        expect(response.status).toBe(200);
    });

    test('AC2: GET /opportunities/filter?location=Remote should return 200', async () => {
        const response = await request(app).get('/opportunities/filter?location=Remote');
        expect(response.status).toBe(200);
    });

    test('AC3: GET /opportunities/filter?deadline=this-month should return 200', async () => {
        const response = await request(app).get('/opportunities/filter?deadline=this-month');
        expect(response.status).toBe(200);
    });

    test('AC4: GET /opportunities/filter with multiple filters should return 200', async () => {
        const response = await request(app).get('/opportunities/filter?type=Internship&location=Sydney CBD');
        expect(response.status).toBe(200);
    });

    test('AC4: combined filters with no results should still return 200', async () => {
        const response = await request(app).get('/opportunities/filter?type=Event&location=Melbourne');
        expect(response.status).toBe(200);
    });

});

// ─── REQ-04: View Opportunity Details ────────────────────────────────────────

describe('REQ-04: View Opportunity Details - Integration Tests', () => {

    // AC1 - Valid opportunity returns 200
    test('AC1: GET /opportunities/1 should return status 200', async () => {
        const response = await request(app).get('/opportunities/1');
        expect(response.status).toBe(200);
    });

    // AC1 - Response is HTML
    test('AC1: GET /opportunities/1 should return HTML content', async () => {
        const response = await request(app).get('/opportunities/1');
        expect(response.headers['content-type']).toMatch(/html/);
    });

    // AC2 - Another valid opportunity returns 200
    test('AC2: GET /opportunities/2 should return status 200', async () => {
        const response = await request(app).get('/opportunities/2');
        expect(response.status).toBe(200);
    });

    // AC3 - Non-existent opportunity returns 404
    test('AC3: GET /opportunities/999 should return status 404', async () => {
        const response = await request(app).get('/opportunities/999');
        expect(response.status).toBe(404);
    });

    // AC3 - Invalid ID returns 404
    test('AC3: GET /opportunities/abc should return 404', async () => {
        const response = await request(app).get('/opportunities/abc');
        expect(response.status).toBe(404);
    });

});
// ─── REQ-05: Save and Unsave Opportunity ─────────────────────────────────────

describe('REQ-05: Save and Unsave Opportunity - Integration Tests', () => {

    // AC1 - POST save redirects
    test('AC1: POST /opportunities/5/save should redirect', async () => {
        const response = await request(app)
            .post('/opportunities/5/save');
        expect(response.status).toBe(302);
    });

    // AC2 - POST unsave redirects
    test('AC2: POST /opportunities/5/unsave should redirect', async () => {
        const response = await request(app)
            .post('/opportunities/5/unsave');
        expect(response.status).toBe(302);
    });

    // AC3 - GET saved list returns 200
    test('AC3: GET /opportunities/saved should return status 200', async () => {
        const response = await request(app).get('/opportunities/saved');
        expect(response.status).toBe(200);
    });

    // AC3 - Saved list returns HTML
    test('AC3: GET /opportunities/saved should return HTML content', async () => {
        const response = await request(app).get('/opportunities/saved');
        expect(response.headers['content-type']).toMatch(/html/);
    });

    // AC4 - Saving same opportunity twice redirects with already-saved
    test('AC4: POST save twice should redirect with already-saved message', async () => {
        // First save
        await request(app).post('/opportunities/6/save');

        // Second save
        const response = await request(app).post('/opportunities/6/save');
        expect(response.status).toBe(302);
        expect(response.headers.location).toContain('already-saved');
    });

});

// Close server after all tests
afterAll((done) => {
    runningServer.close(done);
});
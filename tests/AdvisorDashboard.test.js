import {suite, test, after} from "node:test";
import assert from "node:assert";
import {app} from '../app.js';
import request from 'supertest';

suite('Testing AdvisorDashboard page', () => {
    test('AdvisorDashboard Page heading is Students At Risk Analytics', async () => {
        await request(app)
            .get('/advisor')
            .expect(200) //this will check if it recieved a response from the server now which is /advisor
            .expect((res) => {
                assert.ok(
                    res.text.includes('Students At Risk Analytics'),
                    'The advisor dashboard page should contain the heading "Students At Risk Analytics"'
                );
            })
    });
});

// this test is to confirm that the server routes is running as intended, and that the advisor dashboard page is rendering correctly. 
// the test goes to 127.0.0.1:3000/advisor and checks if the page contains the heading "Students At Risk Analytics"
// to run this test use the command "node --test"
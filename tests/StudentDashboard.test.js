import {suite, test, after} from "node:test";
import assert from "node:assert";
import {app} from '../app.js';
import request from 'supertest';

suite('Testing StudentDashboard page', () => {
    test('StudentDashboard Page heading is Welcome Student Name', async () => {
        await request(app)
            .get('/')
            .redirects(1) //currently the server redirects to the student dashboard, but we will change this later when we have a login page
            .expect(200) //this will check if it recieved a response from the server now which is /student
            .expect((res) => {
                assert.ok(
                    res.text.includes('Welcome Student Name'),
                    'The student dashboard page should contain the heading "Welcome Student Name"'
                );
            })
    });
});

// this test is to confirm that the server routes is running as intended, and that the student dashboard page is rendering correctly. 
// the page goes from 127.0.0.1:3000/ to 1270.0.0.1:3000/student and checks if the page contains the heading "Welcome Student Name" which is a placeholder for the actual student name
// to run this test use the command "node --test"
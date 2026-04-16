import request from "supertest";
import app from "../app.js";

let token = "";
let email = "testuser@test.com";

describe("User Profile API Tests", () => {

    test("Register user", async () => {
        const res = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: email,
                password: "123456"
            });

        expect(res.statusCode).toBe(201);
    });

    test("Login user", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: email,
                password: "123456"
            });

        token = res.body.token;

        expect(res.statusCode).toBe(200);
    });

    test("Get profile", async () => {
        const res = await request(app)
            .get("/api/user/profile")
            .set("Authorization", token);

        expect(res.statusCode).toBe(200);
    });

});
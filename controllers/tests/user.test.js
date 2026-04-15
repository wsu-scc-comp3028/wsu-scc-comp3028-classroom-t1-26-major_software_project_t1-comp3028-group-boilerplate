const request = require("supertest");
const app = require("../src/app");

describe("User Profile", () => {

    let token;

    beforeAll(async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({
                email: "test@test.com",
                password: "123456"
            });

        token = res.body.token;
    });

    test("Get profile", async () => {
        const res = await request(app)
            .get("/api/user/profile")
            .set("Authorization", token);

        expect(res.statusCode).toBe(200);
    });

});

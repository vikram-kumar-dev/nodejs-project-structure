import request from "supertest";
import server from "../../../server.js";
import { generateUser } from "../../../shared/utils/faker.util.js";

describe("Register API", () => {
  describe("POST /api/v1/auth/register", () => {
    it("should register user successfully", async () => {
      const user = generateUser();
      const response = await request(server)
        .post("/api/v1/auth/register")
        .send(user);
      expect(response.statusCode).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Registration successfully");
      expect(response.body.data).toHaveProperty("email");
      expect(response.body.data.email).toBe(user.email);
    });

    it("should fail when email is missing", async () => {
      const response = await request(server)
        .post("/api/v1/auth/register")
        .send({
          name: "John Doe",
          password: "123456",
          role: "USER",
        });

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it("should fail when email already exists", async () => {
      await request(server).post("/api/v1/auth/register").send({
        name: "John",
        email: "duplicate@test.com",
        password: "123456",
        role: "USER",
      });

      const response = await request(server)
        .post("/api/v1/auth/register")
        .send({
          name: "John Again",
          email: "duplicate@test.com",
          password: "123456",
          role: "USER",
        });

      expect(response.statusCode).toBe(500);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Email is already registered");
    });

    it("should fail when password is too short", async () => {
      const response = await request(server)
        .post("/api/v1/auth/register")
        .send({
          name: "John",
          email: "john2@test.com",
          password: "12",
          role: "USER",
        });

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });
});

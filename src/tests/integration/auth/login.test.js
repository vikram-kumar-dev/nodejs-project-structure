import request from "supertest";
import server from "../../../server.js";
import { generateUser } from "../../../shared/utils/faker.util.js";

describe("Login API", () => {
  describe("POST /api/v1/auth/login", () => {
    it("should login user successfully", async () => {
      const user = generateUser();
      await request(server).post("/api/v1/auth/register").send(user);

      const response = await request(server).post("/api/v1/auth/login").send({
        email: user.email,
        password: user.password,
      });

      expect(response.statusCode).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe("Login successfully");
      //   expect(response.body.data).toHaveProperty("token"); --- IGNORE ---
    });

    it("should fail when email is missing", async () => {
      const user = generateUser();
      const response = await request(server).post("/api/v1/auth/login").send({
        password: user.password,
      });

      expect(response.statusCode).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it("should fail when password is incorrect", async () => {
      const user = generateUser();
      const response = await request(server).post("/api/v1/auth/login").send({
        email: user.email,
        password: "wrongpassword",
      });

      expect(response.statusCode).toBe(500);
      expect(response.body.success).toBe(false);
    });
  });
});

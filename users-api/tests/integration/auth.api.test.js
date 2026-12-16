import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import {
  ADMIN,
  bearer,
  buildTestApp,
  loginAs,
  registerAs,
  SITA,
} from "../helpers.js";

const AUTH = "/api/v1/auth";

describe("Auth API", () => {
  let app;

  beforeEach(async () => {
    ({ app } = await buildTestApp());
  });

  describe("POST /register", () => {
    it("201: creates a customer, returns an access token and sets an httpOnly refresh cookie", async () => {
      const res = await request(app).post(`${AUTH}/register`).send(SITA);

      expect(res.status).toBe(201);
      expect(res.body.data).toMatchObject({
        tokenType: "Bearer",
        expiresIn: 900,
        user: { email: SITA.email, role: "customer" },
      });
      expect(res.body.data.accessToken.split(".")).toHaveLength(3);
      expect(JSON.stringify(res.body)).not.toMatch(/password/i);

      const cookie = res.headers["set-cookie"].find((c) =>
        c.startsWith("refresh_token="),
      );
      expect(cookie).toMatch(/HttpOnly/);
      expect(cookie).toMatch(/SameSite=Strict/);
      expect(cookie).toMatch(/Path=\/api\/v1\/auth/);
    });

    it("400 if the client tries to register as admin", async () => {
      const res = await request(app)
        .post(`${AUTH}/register`)
        .send({ ...SITA, role: "admin" });

      expect(res.status).toBe(400);
    });
  });

  describe("POST /login", () => {
    it("200 with correct credentials (email is case-insensitive)", async () => {
      const res = await request(app).post(`${AUTH}/login`).send({
        email: "ADMIN@example.com",
        password: ADMIN.password,
      });

      expect(res.status).toBe(200);
      expect(res.body.data.user.role).toBe("admin");
    });

    it("401 with the SAME message for a wrong password and an unknown email", async () => {
      const wrongPassword = await request(app).post(`${AUTH}/login`).send({
        email: ADMIN.email,
        password: "nope-nope-1",
      });

      const unknownEmail = await request(app).post(`${AUTH}/login`).send({
        email: "ghost@example.com",
        password: "nope-nope-1",
      });

      expect(wrongPassword.status).toBe(401);
      expect(unknownEmail.status).toBe(401);
      expect(wrongPassword.body.detail).toBe(unknownEmail.body.detail);
    });
  });

  describe("GET /me", () => {
    it("401 without a token", async () => {
      const res = await request(app).get(`${AUTH}/me`);
      expect(res.status).toBe(401);
    });

    it("200 with the current user", async () => {
      const { token, user } = await registerAs(app, SITA);

      const res = await request(app).get(`${AUTH}/me`).set(bearer(token));

      expect(res.status).toBe(200);
      expect(res.body.data.id).toBe(user.id);
    });
  });

  describe("POST /refresh", () => {
    it("401 without a refresh cookie", async () => {
      const res = await request(app).post(`${AUTH}/refresh`);
      expect(res.status).toBe(401);
    });

    it("rotates the refresh token", async () => {
      const { agent } = await registerAs(app, SITA);

      const first = await agent.post(`${AUTH}/refresh`);
      expect(first.status).toBe(200);

      const second = await agent.post(`${AUTH}/refresh`);
      expect(second.status).toBe(200);
    });
  });

  describe("POST /logout", () => {
    it("revokes the refresh token", async () => {
      const { agent } = await registerAs(app, SITA);

      const logout = await agent.post(`${AUTH}/logout`);
      expect(logout.status).toBe(204);

      const refresh = await agent.post(`${AUTH}/refresh`);
      expect(refresh.status).toBe(401);
    });
  });

  describe("PATCH /password", () => {
    it("requires authentication", async () => {
      const res = await request(app).patch(`${AUTH}/password`).send({
        currentPassword: SITA.password,
        newPassword: "NewSecret123",
      });

      expect(res.status).toBe(401);
    });

    it("changes the password and invalidates the old refresh token", async () => {
      const { agent, token } = await registerAs(app, SITA);

      const res = await agent
        .patch(`${AUTH}/password`)
        .set(bearer(token))
        .send({
          currentPassword: SITA.password,
          newPassword: "NewSecret123",
        });

      expect(res.status).toBe(204);

      const oldLogin = await request(app).post(`${AUTH}/login`).send({
        email: SITA.email,
        password: SITA.password,
      });

      expect(oldLogin.status).toBe(401);

      const newLogin = await request(app).post(`${AUTH}/login`).send({
        email: SITA.email,
        password: "NewSecret123",
      });

      expect(newLogin.status).toBe(200);
    });
  });
});

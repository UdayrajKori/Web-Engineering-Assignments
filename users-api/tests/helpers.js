import request from "supertest";
import { createApp } from "../src/app.js";
import { createContainer } from "../src/container.js";

// Fast fake password hashing for tests.
export const fakeHash = async (plain) => `fake:${plain}`;
export const fakeVerify = async (plain, stored) => stored === `fake:${plain}`;

export const ADMIN = {
  firstName: "Aarav",
  lastName: "Sharma",
  email: "admin@example.com",
  password: "Admin12345",
};

export const SITA = {
  firstName: "Sita",
  lastName: "Gurung",
  email: "sita@example.com",
  password: "Secret123",
};

export const RAM = {
  firstName: "Ram",
  lastName: "Thapa",
  email: "ram@example.com",
  password: "Secret456",
};

// Create a fresh app and store for every test.
export async function buildTestApp(overrides = {}) {
  const container = createContainer({
    hashPassword: fakeHash,
    verifyPassword: fakeVerify,
    ...overrides,
  });

  const admin = await container.usersService.create(ADMIN, { role: "admin" });

  return { app: createApp(container), container, admin };
}

// Register a user and return their token and session agent.
export async function registerAs(app, person) {
  const agent = request.agent(app);
  const res = await agent.post("/api/v1/auth/register").send(person);

  return {
    user: res.body.data.user,
    token: res.body.data.accessToken,
    agent,
  };
}

// Log in and return the user's token.
export async function loginAs(app, { email, password }) {
  const agent = request.agent(app);
  const res = await agent.post("/api/v1/auth/login").send({ email, password });

  return {
    user: res.body.data.user,
    token: res.body.data.accessToken,
    agent,
  };
}

export const bearer = (token) => ({
  Authorization: `Bearer ${token}`,
});

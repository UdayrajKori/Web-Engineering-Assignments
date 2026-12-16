import { describe, it, expect, vi } from "vitest";
import { UsersController } from "../../src/controllers/users.controller.js";

describe("UsersController", () => {
  it("create → 201 + Location + the created user", async () => {
    const user = { id: "u1", firstName: "Sita" };
    const usersService = {
      create: vi.fn().mockResolvedValue(user),
    };
    const controller = new UsersController(usersService);

    const req = {
      body: { firstName: "Sita", password: "Secret123" },
      baseUrl: "/api/v1/users",
    };
    const res = {
      status: vi.fn().mockReturnThis(),
      location: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };

    await controller.create(req, res);

    expect(usersService.create).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.location).toHaveBeenCalledWith("/api/v1/users/u1");
    expect(res.json).toHaveBeenCalledWith({ data: user });
  });

  it("getById passes the route param to the service", async () => {
    const user = { id: "u1", firstName: "Sita" };
    const usersService = {
      getById: vi.fn().mockResolvedValue(user),
    };
    const controller = new UsersController(usersService);

    const req = { params: { id: "u1" } };
    const res = { json: vi.fn() };

    await controller.getById(req, res);

    expect(usersService.getById).toHaveBeenCalledWith("u1");
    expect(res.json).toHaveBeenCalledWith({ data: user });
  });

  it("remove → 204 with no body", async () => {
    const usersService = {
      remove: vi.fn().mockResolvedValue(undefined),
    };
    const controller = new UsersController(usersService);

    const req = { params: { id: "u1" } };
    const res = {
      status: vi.fn().mockReturnThis(),
      end: vi.fn(),
    };

    await controller.remove(req, res);

    expect(usersService.remove).toHaveBeenCalledWith("u1");
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.end).toHaveBeenCalled();
  });

  it("lets service errors propagate", async () => {
    const error = new Error("Service failed");
    const usersService = {
      getById: vi.fn().mockRejectedValue(error),
    };
    const controller = new UsersController(usersService);

    await expect(
      controller.getById({ params: { id: "u1" } }, { json: vi.fn() }),
    ).rejects.toThrow("Service failed");
  });

  it("works when a method is passed as a plain function", async () => {
    const usersService = {
      list: vi.fn().mockResolvedValue({
        data: [],
        meta: { page: 1, limit: 10, total: 0, totalPages: 0 },
      }),
    };
    const controller = new UsersController(usersService);

    const res = { json: vi.fn() };
    const detachedList = controller.list;

    await detachedList(
      {
        query: {},
        baseUrl: "/api/v1/users",
        protocol: "http",
        get: () => "localhost",
      },
      res,
    );

    expect(usersService.list).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalled();
  });
});

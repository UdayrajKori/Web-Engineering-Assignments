import { Router } from "express";
import { requirePermission, requireRole } from "../middleware/authorize.js";
import { validateBody } from "../middleware/validate-body.js";
import { validateIdParam } from "../middleware/validate-id.js";
import { changeRoleSchema } from "../validators/auth.schema.js";
import {
  completeUploadSchema,
  presignSchema,
} from "../validators/upload.schema.js";
import {
  createUserSchema,
  updateUserSchema,
} from "../validators/user.schema.js";

export function createUsersRouter(usersControllerOrOptions, options = {}) {
  const isOptions = usersControllerOrOptions?.usersController !== undefined;

  const c = isOptions
    ? usersControllerOrOptions.usersController
    : usersControllerOrOptions;

  const a = isOptions
    ? usersControllerOrOptions.avatarController
    : options.avatarController;

  const avatarUpload = isOptions
    ? usersControllerOrOptions.avatarUpload
    : options.avatarUpload;

  const authenticate = isOptions
    ? usersControllerOrOptions.authenticate
    : options.authenticate;

  const router = Router();

  const auth = authenticate ? [authenticate] : [];
  const adminOnly = authenticate ? [requireRole("admin")] : [];
  const readPermission = authenticate ? [requirePermission("users:read")] : [];
  const updatePermission = authenticate
    ? [requirePermission("users:update")]
    : [];
  const deletePermission = authenticate
    ? [requirePermission("users:delete")]
    : [];

  if (authenticate) {
    router.use(authenticate);
  }

  router.param("id", validateIdParam);

  router.get("/", ...adminOnly, c.list);

  router.post("/", ...adminOnly, validateBody(createUserSchema), c.create);

  router.get("/:id", ...readPermission, c.getById);

  router.patch(
    "/:id",
    ...updatePermission,
    validateBody(updateUserSchema, { partial: true }),
    c.update,
  );

  router.patch(
    "/:id/role",
    ...adminOnly,
    validateBody(changeRoleSchema),
    c.changeRole,
  );

  router.delete("/:id", ...deletePermission, c.remove);

  // Avatar routes (Assignment 2.4)
  if (a && avatarUpload) {
    router.post("/:id/avatar", ...updatePermission, avatarUpload, a.upload);

    router.delete("/:id/avatar", ...updatePermission, a.remove);

    router.post(
      "/:id/avatar/presign",
      ...updatePermission,
      validateBody(presignSchema),
      a.presign,
    );

    router.post(
      "/:id/avatar/complete",
      ...updatePermission,
      validateBody(completeUploadSchema),
      a.complete,
    );
  }

  return router;
}

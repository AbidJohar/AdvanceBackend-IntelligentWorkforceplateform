import { Router } from "express";

import { roleController } from "./role.controller.js";
import { validate } from "../../middlewares/validate.js";

import {
  createRoleSchema,
  updateRoleSchema,
} from "./role.schema.js";

const router = Router();

// Create role
router.post(
  "/create-role",
  validate(createRoleSchema),
  (req, res, next) => roleController.create(req, res, next)
);

// Fetch all roles
router.get(
  "/fetch-all-roles",
  (req, res, next) => roleController.getAll(req, res, next)
);

// Fetch role by ID
router.get(
  "/get-role-byId/:id",
  (req, res, next) => roleController.getById(req, res, next)
);

// Update role
router.patch(
  "/update-role/:id",
  validate(updateRoleSchema),
  (req, res, next) => roleController.update(req, res, next)
);

// Delete role
router.delete(
  "/delete-role/:id",
  (req, res, next) => roleController.delete(req, res, next)
);

export default router;
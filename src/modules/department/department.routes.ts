import express from "express";

import { departmentController } from "./department.controller.js";
import { validate } from "../../middlewares/validate.js";

import {
  createDepartmentSchema,
  updateDepartmentSchema,
} from "./department.schema.js";

const router = express.Router();

// Create department
router.post(
  "/create-department",
  validate(createDepartmentSchema),
  (req, res, next) => departmentController.create(req, res, next)
);

// Get all departments
router.get(
  "/get-all-departments",
  (req, res, next) => departmentController.getAll(req, res, next)
);

// Get department by ID
router.get(
  "/get-department-byId/:id",
  (req, res, next) => departmentController.getDepartmentById(req, res, next)
);

// Update department
router.patch(
  "/update-department/:id",
  validate(updateDepartmentSchema),
  (req, res, next) => departmentController.update(req, res, next)
);

// Delete department
router.delete(
  "/delete-department/:id",
  (req, res, next) => departmentController.delete(req, res, next)
);

export default router;
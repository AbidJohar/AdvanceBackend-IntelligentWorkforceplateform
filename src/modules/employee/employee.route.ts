
import { Router } from "express";

import { employeeController } from "./employee.controller.js";
import { validate } from "../../middlewares/validate.js";

import {
  createEmployeeSchema,
  updateEmployeeSchema,
} from "./employee.schema.js";

const router = Router();



// Create employee
router.post(
  "/create-employee",
  validate(createEmployeeSchema),
  (req, res, next) =>  employeeController.create(req, res, next)
);

// Get all employees
router.get(
  "/fetch-all-employees",
  (req, res, next) => employeeController.getAll(req, res, next)
);

// Get employee by ID
router.get(
  "/get-employee-byId/:id",
  (req, res, next) => employeeController.getById(req, res, next)
);

// Update employee
router.patch(
  "/update-employee/:id",
  validate(updateEmployeeSchema),
  (req, res, next) => employeeController.update(req, res, next)
);

// Delete employee
router.delete(
  "/delete-employee/:id",
  (req, res, next) => employeeController.delete(req, res, next)
);

export default router;

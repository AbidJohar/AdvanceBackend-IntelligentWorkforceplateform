import type { Request, Response, NextFunction } from "express";

import { employeeService } from "./employee.service.js";
import { ApiError } from "../../utils/AppErrors.js";

export class EmployeeController {

  // Create employee
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const employee = await employeeService.createEmployee(req.body);

      return res.status(201).json({
        success: true,
        message: "Employee created successfully",
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all employees
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const employees = await employeeService.getAllEmployees();

      return res.status(200).json({
        success: true,
        message: "Employees retrieved successfully",
        data: employees,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get employee by ID
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new ApiError(400, "Invalid employee ID");
      }

      const employee = await employeeService.getEmployeeById(id);

      return res.status(200).json({
        success: true,
        message: "Employee retrieved successfully",
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }

  // Update employee
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new ApiError(400, "Invalid employee ID");
      }

      const employee = await employeeService.updateEmployee(id, req.body);

      return res.status(200).json({
        success: true,
        message: "Employee updated successfully",
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }

  // Deactivate employee
  async deactivate(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new ApiError(400, "Invalid employee ID");
      }

      const employee = await employeeService.deactivateEmployee(id);

      return res.status(200).json({
        success: true,
        message: "Employee deactivated successfully",
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }

  // Reactivate employee
  async reactivate(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new ApiError(400, "Invalid employee ID");
      }

      const employee = await employeeService.reactivateEmployee(id);

      return res.status(200).json({
        success: true,
        message: "Employee reactivated successfully",
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const employeeController = new EmployeeController();

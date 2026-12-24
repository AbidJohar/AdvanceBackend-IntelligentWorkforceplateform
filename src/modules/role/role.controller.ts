import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../../utils/AppErrors.js";
import { roleService } from "./role.service.js";

export class RoleController {
  // Create role
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const role = await roleService.createRole(req.body);

      return res.status(201).json({
        success: true,
        message: "Role created successfully",
        data: role,
      });
    } catch (error) {
      next(error);
    }
  }

  // Fetch all roles
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const roles = await roleService.getAllRoles();

      return res.status(200).json({
        success: true,
        message: "Roles retrieved successfully",
        data: roles,
      });
    } catch (error) {
      next(error);
    }
  }

  // Fetch role by ID
  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new ApiError(400, "Invalid role ID");
      }

      const role = await roleService.getRoleById(id);

      return res.status(200).json({
        success: true,
        message: "Role retrieved successfully",
        data: role,
      });
    } catch (error) {
      next(error);
    }
  }

  // Update role
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new ApiError(400, "Invalid role ID");
      }

      const role = await roleService.updateRole(id, req.body);

      return res.status(200).json({
        success: true,
        message: "Role updated successfully",
        data: role,
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete role
  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new ApiError(400, "Invalid role ID");
      }

      await roleService.deleteRole(id);

      return res.status(200).json({
        success: true,
        message: "Role deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export const roleController = new RoleController();
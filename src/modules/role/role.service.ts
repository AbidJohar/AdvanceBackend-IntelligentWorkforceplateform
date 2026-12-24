import { ApiError } from "../../utils/AppErrors.js";
import type { Prisma } from "../../generated/prisma/client.js";

import { roleRepository } from "./role.repository.js";
import type { CreateRoleDTO, UpdateRoleDTO } from "./role.dto.js";

class RoleService {
  // Create role
  async createRole(data: CreateRoleDTO) {
    const existingRole = await roleRepository.findByName(data.name);

    if (existingRole) {
      throw new ApiError(409, "Role with this name already exists");
    }

    return roleRepository.create({
      name: data.name,
      description: data.description,
    });
  }

  // Fetch all roles
  async getAllRoles() {
    return roleRepository.findAll();
  }

  // Fetch role by ID
  async getRoleById(id: number) {
    const role = await roleRepository.findById(id);

    if (!role) {
      throw new ApiError(404, "Role not found");
    }

    return role;
  }

  // Update role
  async updateRole(id: number, data: UpdateRoleDTO) {
    await this.getRoleById(id);

    if (data.name !== undefined) {
      const existingRole = await roleRepository.findByName(data.name);

      if (existingRole && existingRole.id !== id) {
        throw new ApiError(409, "Role name is already assigned");
      }
    }

    const updateData: Prisma.RoleUpdateInput = {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.description !== undefined && {
        description: data.description,
      }),
    };

    return roleRepository.update(id, updateData);
  }

  // Delete role
  async deleteRole(id: number) {
    await this.getRoleById(id);

    const employeeCount = await roleRepository.countEmployees(id);

    if (employeeCount > 0) {
      throw new ApiError(
        409,
        "Cannot delete this role because employees are assigned to it"
      );
    }

    return roleRepository.delete(id);
  }
}

export const roleService = new RoleService();
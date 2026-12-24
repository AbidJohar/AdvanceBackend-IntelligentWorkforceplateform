import { prisma } from "../../infrastructure/database/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";

class RoleRepository {
  async create(data: Prisma.RoleCreateInput) {
    return prisma.role.create({ data });
  }

  async findAll() {
    return prisma.role.findMany({
      orderBy: { id: "asc" },
    });
  }

  async findById(id: number) {
    return prisma.role.findUnique({
      where: { id },
    });
  }

  async findByName(name: string) {
    return prisma.role.findUnique({
      where: { name },
    });
  }

  async countEmployees(roleId: number) {
    return prisma.employee.count({
      where: { roleId },
    });
  }

  async update(id: number, data: Prisma.RoleUpdateInput) {
    return prisma.role.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.role.delete({
      where: { id },
    });
  }
}

export const roleRepository = new RoleRepository();
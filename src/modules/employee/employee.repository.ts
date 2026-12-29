
import { prisma } from "../../infrastructure/database/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";

class EmployeeRepository {

  // Create employee
  async create(data: Prisma.EmployeeCreateInput) {
    return prisma.employee.create({
      data,
      include: {
        department: true,
        role: true,
      },
    });
  }

  // Find employee by email
  async findByEmail(email: string) {
    return prisma.employee.findUnique({
      where: { email },
    });
  }

  // Get all employees
  async findAll() {
    return prisma.employee.findMany({
      include: {
        department: true,
        role: true,
      },
    });
  }

  // Get employee by ID
  async findById(id: number) {
    return prisma.employee.findUnique({
      where: { id },
      include: {
        department: true,
        role: true,
      },
    });
  }

  // Update employee
  async update(id: number, data: Prisma.EmployeeUpdateInput) {
    return prisma.employee.update({
      where: { id },
      data,
      include: {
        department: true,
        role: true,
      },
    });
  }

  // Deactivate employee
  async deactivate(id: number) {
    return prisma.$transaction(async (tx) => {

      // Deactivate employee
      const employee = await tx.employee.update({
        where: { id },
        data: {
          isActive: false,
        },
        include: {
          department: true,
          role: true,
        },
      });

      // Find associated user account
      const user = await tx.user.findUnique({
        where: {
          employeeId: id,
        },
        select: {
          id: true,
        },
      });

      if (user) {

        // Deactivate user account
        await tx.user.update({
          where: {
            id: user.id,
          },
          data: {
            isActive: false,
          },
        });

        // Revoke all active refresh tokens
        await tx.refreshToken.updateMany({
          where: {
            userId: user.id,
            revokedAt: null,
          },
          data: {
            revokedAt: new Date(),
          },
        });
      }

      return employee;
    });
  }

  // Reactivate employee
  async reactivate(id: number) {
    return prisma.employee.update({
      where: { id },
      data: {
        isActive: true,
      },
      include: {
        department: true,
        role: true,
      },
    });
  }
}

export const employeeRepository = new EmployeeRepository();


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

  // Delete employee
  async delete(id: number) {
    return prisma.employee.delete({
      where: { id },
    });
  }
}

export const employeeRepository = new EmployeeRepository();

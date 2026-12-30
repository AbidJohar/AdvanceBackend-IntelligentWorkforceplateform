
import { prisma } from "../../infrastructure/database/prisma.js";
import type { Prisma } from "../../generated/prisma/client.js";

export class UserRepository {
  // Find user by email
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  // Find user by ID
  async findById(id: number) {
    return prisma.user.findUnique({
      where: { id },
      include: {
        employee: {
          include: {
            department: true,
            role: true,
          },
        },
      },
    });
  }

  // Find user by employee ID
  async findByEmployeeId(employeeId: number) {
    return prisma.user.findUnique({
      where: { employeeId },
    });
  }

  // Get user authentication status
async findAuthStatusById(id: number) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      isActive: true,
      employee: {
        select: {
          isActive: true,
        },
      },
    },
  });
}

  // Create user
  async create(data: Prisma.UserCreateInput) {
    return prisma.user.create({
      data,
    });
  }
}

export const userRepository = new UserRepository();

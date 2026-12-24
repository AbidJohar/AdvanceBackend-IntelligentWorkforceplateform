
import { userRepository } from "./user.repository.js";
import { hashPassword } from "../../utils/password.js";
import { ApiError } from "../../utils/AppErrors.js";
import type { RegisterDTO } from "../auth/auth.schema.js";
import { prisma } from "../../infrastructure/database/prisma.js";

export class UserService {
  async registerUser(data: RegisterDTO) {
    // 1. Find the employee
    const employee = await prisma.employee.findUnique({
      where: { id: data.employeeId },
    });

    if (!employee) {
      throw new ApiError(404, "Employee not found");
    }

    // 2. Verify employee email
    if (employee.email.toLowerCase() !== data.email.toLowerCase()) {
      throw new ApiError(
        400,
        "Email does not match the employee record"
      );
    }

    // 3. Check whether employee already has an account
    const existingEmployeeAccount =
      await userRepository.findByEmployeeId(data.employeeId);

    if (existingEmployeeAccount) {
      throw new ApiError(
        409,
        "An account already exists for this employee"
      );
    }

    // 4. Check email uniqueness
    const existingUser = await userRepository.findByEmail(data.email);

    if (existingUser) {
      throw new ApiError(409, "Email is already registered");
    }

    // 5. Hash password
    const passwordHash = await hashPassword(data.password);

    // 6. Create user
    const user = await userRepository.create({
      email: employee.email,
      passwordHash,
      employee: {
        connect: { id: employee.id },
      },
    });

    // 7. Never return passwordHash
    const { passwordHash: _, ...safeUser } = user;

    return safeUser;
  }
}

export const userService = new UserService();

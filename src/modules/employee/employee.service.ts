
import { ApiError } from "../../utils/AppErrors.js";
import type { Prisma } from "../../generated/prisma/client.js";

import { employeeRepository } from "./employee.repository.js";
import type {
  CreateEmployeeDTO,
  UpdateEmployeeDTO,
} from "./employee.dto.js";

class EmployeeService {

  // Create employee
  async createEmployee(data: CreateEmployeeDTO) {
    const existingEmployee = await employeeRepository.findByEmail(data.email);

    if (existingEmployee) {
      throw new ApiError(409, "Employee with this email already exists");
    }

    return employeeRepository.create({
      name: data.name,
      email: data.email,
      salary: data.salary,
      hireDate: data.hireDate,
      ...(data.phone !== undefined && { phone: data.phone }),
      ...(data.isActive !== undefined && { isActive: data.isActive }),

      department: {
        connect: { id: data.departmentId },
      },

      role: {
        connect: { id: data.roleId },
      },
    });
  }

  // Get all employees
  async getAllEmployees() {
    return employeeRepository.findAll();
  }

  // Get employee by ID
  async getEmployeeById(id: number) {
    const employee = await employeeRepository.findById(id);

    if (!employee) {
      throw new ApiError(404, "Employee not found");
    }

    return employee;
  }

  // Update employee
  async updateEmployee(id: number, data: UpdateEmployeeDTO) {
    await this.getEmployeeById(id);

    if (data.email) {
      const existingEmployee = await employeeRepository.findByEmail(data.email);

      if (existingEmployee && existingEmployee.id !== id) {
        throw new ApiError(409, "Email is already assigned to another employee");
      }
    }

    const updateData: Prisma.EmployeeUpdateInput = {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.email !== undefined && { email: data.email }),
      ...(data.phone !== undefined && { phone: data.phone }),
      ...(data.salary !== undefined && { salary: data.salary }),
      ...(data.hireDate !== undefined && { hireDate: data.hireDate }),
      ...(data.isActive !== undefined && { isActive: data.isActive }),

      ...(data.departmentId !== undefined && {
        department: {
          connect: { id: data.departmentId },
        },
      }),

      ...(data.roleId !== undefined && {
        role: {
          connect: { id: data.roleId },
        },
      }),
    };

    return employeeRepository.update(id, updateData);
  }

  // Delete employee
  async deleteEmployee(id: number) {
    await this.getEmployeeById(id);

    return employeeRepository.delete(id);
  }
}

export const employeeService = new EmployeeService();

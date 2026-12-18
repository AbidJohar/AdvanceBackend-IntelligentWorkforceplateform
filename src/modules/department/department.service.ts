import { ApiError } from "../../utils/AppErrors.js";
import { departmentRepository } from "./department.repository.js";

interface CreateDepartmentDTO {
  name: string;
  description?: string;
}

interface UpdateDepartmentDTO {
  name?: string;
  description?: string;
  isActive?: boolean;
}

class DepartmentService {

  async createDepartment(data: CreateDepartmentDTO) {
    return departmentRepository.create(data);
  }

  async getAllDepartments() {
    return departmentRepository.findAll();
  }

  async getDepartmentById(id: number) {
    const department = await departmentRepository.findById(id);

    if (!department) {
      throw new ApiError(404, "Department not found");
    }

    return department;
  }

  async updateDepartment(id: number, data: UpdateDepartmentDTO) {
    await this.getDepartmentById(id);

    return departmentRepository.update(id, data);
  }

  async deleteDepartment(id: number) {
    await this.getDepartmentById(id);

    await departmentRepository.delete(id);
  }
}

export const departmentService = new DepartmentService();
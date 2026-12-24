
export interface CreateEmployeeDTO {
  name: string;
  email: string;
  phone?: string;
  salary: string;
  hireDate: Date;
  isActive?: boolean;
  departmentId: number;
  roleId: number;
}

export interface UpdateEmployeeDTO {
  name?: string;
  email?: string;
  phone?: string;
  salary?: string;
  hireDate?: Date;
  isActive?: boolean;
  departmentId?: number;
  roleId?: number;
}

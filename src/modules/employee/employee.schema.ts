
import { z } from "zod";

const salarySchema = z
  .union([z.string(), z.number()])
  .transform(String)
  .refine(
    (value) => /^\d{1,10}(\.\d{1,2})?$/.test(value),
    "Salary must be a valid amount with up to 2 decimal places"
  );

export const createEmployeeSchema = z.object({
  name: z.string().trim().min(2).max(150),

  email: z.string().trim().email().max(255),

  phone: z.string().max(30).optional(),

  salary: salarySchema,

  hireDate: z.coerce.date(),

  isActive: z.boolean().optional(),

  departmentId: z.number().int().positive(),

  roleId: z.number().int().positive(),
});

export const updateEmployeeSchema = createEmployeeSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided"
  );

import { z } from "zod";

export const createDepartmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Department name must contain at least 2 characters")
    .max(100, "Department name cannot exceed 100 characters"),

  description: z
    .string()
    .trim()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),
});


export const updateDepartmentSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Department name must contain at least 2 characters")
    .max(100, "Department name cannot exceed 100 characters")
    .optional(),

  description: z.string()
    .trim()
    .max(500, "Description cannot exceed 500 characters")
    .optional(),

  isActive: z.boolean().optional(),
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field must be provided" }
);



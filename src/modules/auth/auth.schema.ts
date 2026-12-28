
import { z } from "zod";

export const registerSchema = z.object({
  employeeId: z.number().int().positive(),

  email: z
    .string()
    .trim()
    .email("Please provide a valid email address"),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters")
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Password cannot exceed 72 bytes"
    ),
});

export type RegisterDTO = z.infer<typeof registerSchema>;



export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address"),

  password: z
    .string()
    .min(1, "Password is required"),
});

export type LoginDTO = z.infer<typeof loginSchema>;


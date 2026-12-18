import { z } from "zod";


export const createEmployeeSchema = z.object({
    name :  z.string().min(2, "name is required"),
    salary : z.number().positive("Salary must be in positive"),
    contact : z.string().min(1, "Contact no is required"),
    department : z.string().min(2, "Department is required")
});
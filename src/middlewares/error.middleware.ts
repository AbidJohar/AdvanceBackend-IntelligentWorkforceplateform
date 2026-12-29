
import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";
import { ApiError } from "../utils/AppErrors.js";

export const errorMiddleware = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {

  // 1. Custom application errors
  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  // 2. Zod validation errors
  if (error instanceof ZodError) {
  return res.status(400).json({
    success: false,
    message: "Validation failed",
    errors: error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    })),
  });
}

  // 3. Prisma known request errors
  if (error instanceof Prisma.PrismaClientKnownRequestError) {

    // Duplicate record / unique constraint violation
    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "A record with this value already exists",
      });
    }

    if (error.code === "P2003") {
  return res.status(409).json({
    success: false,
    message:
      "Cannot delete this record because it is referenced by another record.",
  });
}

    // Requested record not found
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Requested record not found",
      });
    }
  }

  // 4. Unexpected errors
  console.error(error);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

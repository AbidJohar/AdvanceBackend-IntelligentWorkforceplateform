
import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";
import { ApiError } from "../utils/AppErrors.js";

export const errorMiddleware = (
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {

  // 1. Custom application errors
  if (error instanceof ApiError) {
    if (error.statusCode >= 500) {
      req.log.error(
        { err: error, userId: req.user?.id },
        "Application server error"
      );
    }

    res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
    return;
  }

  // 2. Zod validation errors
  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  // 3. Prisma known request errors
  if (error instanceof Prisma.PrismaClientKnownRequestError) {

    // Duplicate record / unique constraint violation
    if (error.code === "P2002") {
      res.status(409).json({
        success: false,
        message: "A record with this value already exists",
      });
      return;
    }

    // Foreign key constraint violation
    if (error.code === "P2003") {
      res.status(409).json({
        success: false,
        message:
          "Cannot delete this record because it is referenced by another record.",
      });
      return;
    }

    // Requested record not found
    if (error.code === "P2025") {
      res.status(404).json({
        success: false,
        message: "Requested record not found",
      });
      return;
    }
  }

  // 4. Unexpected errors
  const normalizedError =
    error instanceof Error
      ? error
      : new Error("Non-Error value thrown", { cause: error });

  req.log.error(
    {
      err: normalizedError,
      userId: req.user?.id,
    },
    "Unexpected server error"
  );

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

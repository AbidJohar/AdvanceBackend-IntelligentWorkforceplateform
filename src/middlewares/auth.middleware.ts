import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/token.js";
import { ApiError } from "../utils/AppErrors.js";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    // Check whether Authorization header exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Access token is required");
    }

    // Extract token from Bearer <token>
    const accessToken = authHeader.split(" ")[1];

    if (!accessToken) {
      throw new ApiError(401, "Invalid authorization header");
    }

    // Verify JWT and extract user ID
    const userId = await verifyAccessToken(accessToken);

    // Attach authenticated user to request
    req.user = {
      id: userId,
    };

    next();
  } catch (error) {
    if (error instanceof ApiError) {
      return next(error);
    }

    // Invalid, expired or tampered JWT
    next(new ApiError(401, "Invalid or expired access token"));
  }
};
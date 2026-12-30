
import type { Request, Response, NextFunction } from "express";

import { verifyAccessToken } from "../utils/token.js";
import { ApiError } from "../utils/AppErrors.js";
import { userRepository } from "../modules/user/user.repository.js";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  // Check Authorization header
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new ApiError(401, "Access token is required"));
  }

  const accessToken = authHeader.split(" ")[1];

  if (!accessToken) {
    return next(new ApiError(401, "Invalid authorization header"));
  }

  let userId: number;

  // Verify access token
  try {
    userId = await verifyAccessToken(accessToken);
  } catch {
    return next(new ApiError(401, "Invalid or expired access token"));
  }

  try {
    // Check current user status in database
    const user = await userRepository.findAuthStatusById(userId);

    if (!user) {
      return next(new ApiError(401, "User account not found"));
    }

    if (!user.isActive) {
      return next(new ApiError(403, "Your account is inactive"));
    }

    if (user.employee && !user.employee.isActive) {
      return next(new ApiError(403, "Your employee account is inactive"));
    }

    // Attach authenticated user
    req.user = {
      id: user.id,
    };

    next();

  } catch (error) {
    next(error);
  }
};

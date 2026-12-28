
import { userRepository } from "../user/user.repository.js";
import { authRepository } from "./auth.repository.js";

import { comparePassword } from "../../utils/password.js";
import { generateAccessToken } from "../../utils/token.js";

import {
  generateRefreshToken,
  hashRefreshToken,
  getRefreshTokenExpiry,
} from "../../utils/refresh-token.js";

import { ApiError } from "../../utils/AppErrors.js";
import type { LoginDTO } from "./auth.schema.js";

export class AuthService {

  async login(data: LoginDTO) {
    // 1. Normalize email
    const email = data.email.trim().toLowerCase();

    // 2. Find user
    const user = await userRepository.findByEmail(email);

    if (!user) {
      throw new ApiError(401, "Invalid email or password");
    }

    // 3. Verify password
    const isPasswordValid = await comparePassword(
      data.password,
      user.passwordHash
    );

    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid email or password");
    }

    // 4. Check account status
    if (!user.isActive) {
      throw new ApiError(403, "Your account is inactive");
    }

    // 5. Generate access token
    const accessToken = await generateAccessToken(user.id);

    // 6. Generate refresh token
    const refreshToken = generateRefreshToken();

    // 7. Hash refresh token
    const tokenHash = hashRefreshToken(refreshToken);

    // 8. Calculate expiration
    const expiresAt = getRefreshTokenExpiry();

    // 9. Store refresh token hash in database
    await authRepository.createRefreshToken(
      user.id,
      tokenHash,
      expiresAt
    );

    // 10. Remove password hash from response
    const { passwordHash: _, ...safeUser } = user;

    return {
      user: safeUser,
      accessToken,
      refreshToken,
    };
  }


async refresh(refreshToken: string) {
  if (!refreshToken) {
    throw new ApiError(401, "Refresh token is required");
  }

 

  const tokenHash = hashRefreshToken(refreshToken);

  const storedToken = await authRepository.findRefreshToken(tokenHash);

  if (!storedToken) {
    throw new ApiError(401, "Invalid refresh token");
  }

   const user = await userRepository.findById(storedToken.userId);

  if (!user || !user.isActive) {
  throw new ApiError(401, "Invalid refresh token");
  }

  if (storedToken.revokedAt || storedToken.expiresAt <= new Date()) {
    throw new ApiError(401, "Refresh token is expired or revoked");
  }

  const newAccessToken = await generateAccessToken(storedToken.userId);

  const newRefreshToken = generateRefreshToken();

  const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

  const newExpiresAt = getRefreshTokenExpiry();

  try {
    await authRepository.rotateRefreshToken(
      storedToken.id,
      storedToken.userId,
      newRefreshTokenHash,
      newExpiresAt
    );
  } catch (error) {
    if (error instanceof Error &&
        error.message === "Refresh token is no longer valid") {
      throw new ApiError(401, "Refresh token is no longer valid");
    }

    throw error;
  }

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
}


}

export const authService = new AuthService();

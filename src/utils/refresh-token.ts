
import "dotenv/config";
import { randomBytes, createHash } from "node:crypto";

// Generate a cryptographically secure refresh token
export const generateRefreshToken = (): string => {
  return randomBytes(64).toString("base64url");
};

// Hash refresh token before database storage
export const hashRefreshToken = (token: string): string => {
  return createHash("sha256")
    .update(token)
    .digest("hex");
};

// Calculate refresh token expiration
export const getRefreshTokenExpiry = (): Date => {
  const expiryDays = Number(
    process.env.JWT_REFRESH_EXPIRES_IN_DAYS || 7
  );

  if (!Number.isInteger(expiryDays) || expiryDays <= 0) {
    throw new Error("Invalid refresh token expiration configuration");
  }

  return new Date(
    Date.now() + expiryDays * 24 * 60 * 60 * 1000
  );
};

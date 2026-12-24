
import "dotenv/config";
import { SignJWT, jwtVerify } from "jose";

// Read JWT configuration
const accessTokenSecret = process.env.JWT_ACCESS_SECRET;
const accessTokenExpiresIn =
  process.env.JWT_ACCESS_EXPIRES_IN || "15m";

if (!accessTokenSecret || accessTokenSecret.length < 32) {
  throw new Error(
    "JWT_ACCESS_SECRET must be configured with at least 32 characters"
  );
}

// Convert secret into the format jose expects
const secret = new TextEncoder().encode(accessTokenSecret);

// Generate access token
export const generateAccessToken = async (
  userId: number
): Promise<string> => {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime(accessTokenExpiresIn)
    .sign(secret);
};

// Verify access token
export const verifyAccessToken = async (
  token: string
): Promise<number> => {
  const { payload } = await jwtVerify(token, secret, {
    algorithms: ["HS256"],
  });

  const userId = Number(payload.sub);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error("Invalid access token subject");
  }

  return userId;
};


import { prisma } from "../../infrastructure/database/prisma.js";

export class AuthRepository {
    
  async findRefreshToken(tokenHash: string) {
    return prisma.refreshToken.findUnique({
      where: { tokenHash },
    });
  }

  async createRefreshToken(
    userId: number,
    tokenHash: string,
    expiresAt: Date
  ) {
    return prisma.refreshToken.create({
      data: {
        tokenHash,
        expiresAt,
        user: {
          connect: { id: userId },
        },
      },
    });
  }

  async rotateRefreshToken(
    oldTokenId: number,
    userId: number,
    newTokenHash: string,
    expiresAt: Date
  ) {
    return prisma.$transaction(async (tx) => {
      const revokedToken = await tx.refreshToken.updateMany({
        where: {
          id: oldTokenId,
          userId,
          revokedAt: null,
          expiresAt: { gt: new Date() },
        },
        data: {
          revokedAt: new Date(),
        },
      });

      if (revokedToken.count !== 1) {
        throw new Error("Refresh token is no longer valid");
      }

      return tx.refreshToken.create({
        data: {
          tokenHash: newTokenHash,
          expiresAt,
          userId,
        },
      });
    });
  }
}

export const authRepository = new AuthRepository();

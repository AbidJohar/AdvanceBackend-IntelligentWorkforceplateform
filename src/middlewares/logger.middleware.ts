
import type { Request, Response } from "express";
import { randomUUID } from "node:crypto";
import { pinoHttp } from "pino-http";
import logger from "../infrastructure/database/logging/logger.js";

export const httpLogger = pinoHttp<Request, Response>({
  logger,

  genReqId: (_req, res) => {
    const requestId = randomUUID();
    res.setHeader("X-Request-ID", requestId);
    return requestId;
  },

  customProps: (req) => ({
    userId: req.user?.id,
  }),

  customLogLevel: (_req, res, err) => {
    if (err || res.statusCode >= 500) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },

  // Control the information recorded about requests
  serializers: {
    req: (req) => ({
      id: req.id,
      method: req.method,
      url: req.url,
      remoteAddress: req.remoteAddress,
    }),

    res: (res) => ({
      statusCode: res.statusCode,
    }),
  },

  autoLogging: {  
    ignore: (req) => req.url === "/health",
  },
});

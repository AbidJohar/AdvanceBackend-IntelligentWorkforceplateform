
import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";

const logger = pino({
  // Development: debug
  // Production: info
  level: process.env.LOG_LEVEL ?? (isProduction ? "info" : "debug"),

  // Use ISO timestamps instead of Unix timestamps
  timestamp: pino.stdTimeFunctions.isoTime,

  // Identify which application generated the logs
  base: {
    service: "employee-management-api",
  },

  // Prevent sensitive information from appearing in logs
  redact: {
    paths: [
      "password",
      "passwordHash",
      "accessToken",
      "refreshToken",
      "token",
      "secret",

      "req.headers.authorization",
      "req.headers.cookie",
      "res.headers.set-cookie",

      "*.password",
      "*.passwordHash",
      "*.accessToken",
      "*.refreshToken",
      "*.token",
      "*.secret",
    ],
    censor: "[REDACTED]",
  },

  // Pretty formatting only in development
  ...(isProduction
    ? {}
    : {
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
          },
        },
      }),
});

export default logger;


import type { Express } from "express";
import express from "express";

import { helmetMiddleware } from "./helmet.middleware.js";
import { corsMiddleware } from "./cors.middleware.js";
import { apiRateLimiter } from "./rate-limit.middleware.js";
import { cookieParserMiddleware } from "./cookie-parser.middleware.js";

export const configureSecurity = (app: Express): void => {

  // 1. Security headers
  app.use(helmetMiddleware);

  // 2. CORS configuration
  app.use(corsMiddleware);

  // 3. General API rate limiting
  app.use("/api", apiRateLimiter);

  // 4. Parse JSON request bodies
  app.use(express.json({ limit: "1mb" }));

  // 5. Parse URL-encoded request bodies
  app.use(express.urlencoded({
    extended: false,
    limit: "1mb",
  }));

  // 6. Parse cookies
  app.use(cookieParserMiddleware);
};

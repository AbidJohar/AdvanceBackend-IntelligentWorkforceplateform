
import type { Server } from "node:http";

export const configureHttpTimeouts = (server: Server): void => {

  // Maximum time allowed to receive HTTP headers
  server.headersTimeout = 60_000;

  // Maximum time allowed to receive the complete request
  server.requestTimeout = 120_000;

  // How long to keep an idle connection alive
  server.keepAliveTimeout = 5_000;
};

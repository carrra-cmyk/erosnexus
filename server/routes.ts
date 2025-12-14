import type { Express } from "express";
import authRouter from "./auth";
import listingsRouter from "./listings";
import adminRouter from "./admin";
import membershipRouter from "./membership";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // put application routes here
  // prefix all routes with /api
  app.use("/api", authRouter);
  app.use("/api/listings", listingsRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api/membership", membershipRouter);

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  return httpServer;
}

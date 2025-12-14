import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../shared/schema";
import { log } from "./index";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  log("DATABASE_URL environment variable is not set. Database functionality will be disabled.", "db");
}

let dbInstance;
try {
  if (databaseUrl) {
    const sql = neon(databaseUrl);
    dbInstance = drizzle(sql, { schema });
    log("Database connection established (Drizzle).", "db");
  }
} catch (error) {
  log(`Database connection failed: ${error.message}. Database functionality will be disabled.`, "db");
}

export const db = dbInstance;

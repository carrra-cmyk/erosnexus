import { sql, relations } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  integer,
  boolean,
  numeric,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// --- Users Table ---

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  // Additional user fields
  is_admin: boolean("is_admin").default(false).notNull(),
  membership_tier: varchar("membership_tier").default("free").notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// --- Listings Table ---

export const listings = pgTable("listings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  user_id: varchar("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  
  name: varchar("name", { length: 256 }).notNull(),
  age: integer("age").notNull(),
  state: varchar("state", { length: 100 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  subcategory: varchar("subcategory", { length: 100 }).notNull(),
  
  main_image_url: text("main_image_url").notNull(),
  
  verified: boolean("verified").default(false).notNull(),
  vip: boolean("vip").default(false).notNull(),
  
  rating: numeric("rating", { precision: 2, scale: 1 }).default("0.0").notNull(),
  reviews_count: integer("reviews_count").default(0).notNull(),
  
  price_min: integer("price_min").default(0).notNull(), // Using min price as a base
  
  tags: jsonb("tags").$type<string[]>().default([]).notNull(),
  description: text("description").notNull(),
  specials: text("specials"),
  upgrades: jsonb("upgrades").$type<string[]>().default([]).notNull(),
  
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const insertListingSchema = createInsertSchema(listings, {
  age: z.number().int().positive(),
  rating: z.string().regex(/^\d\.\d$/), // Enforce '4.9' format
}).omit({
  id: true,
  user_id: true,
  verified: true,
  vip: true,
  reviews_count: true,
  created_at: true,
  updated_at: true,
});

export type InsertListing = z.infer<typeof insertListingSchema>;
export type Listing = typeof listings.$inferSelect;

// --- Relations ---

export const usersRelations = relations(users, ({ many }) => ({
  listings: many(listings),
}));

export const listingsRelations = relations(listings, ({ one }) => ({
  user: one(users, {
    fields: [listings.user_id],
    references: [users.id],
  }),
}));

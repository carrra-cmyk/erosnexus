import { type User, type InsertUser, users, listings, Listing, InsertListing } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, or, and, ilike } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllListings(filters: Record<string, string>): Promise<Listing[]>;
  getListing(id: string): Promise<Listing | undefined>;
  createListing(listing: InsertListing & { user_id: string }): Promise<Listing>;
  getAllUsers(): Promise<User[]>;
  updateMembership(userId: string, tier: string): Promise<User | undefined>;
}

export class DrizzleStorage implements IStorage {
  private users: Map<string, User>;

  constructor() {
    this.users = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    if (!db) return undefined;
    const user = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return user[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    if (!db) return undefined;
    const user = await db
      .select()
      .from(users)
      .where(eq(users.username, username))
      .limit(1);
    return user[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    if (!db) throw new Error("Database not connected.");
    const user = await db.insert(users).values(insertUser).returning();
    return user[0];
  }

  async getAllListings(filters: Record<string, string>): Promise<Listing[]> {
    if (!db) return [];

    const conditions = [];

    if (filters.q) {
      // Simple full-text search on name and description
      conditions.push(
        or(
          ilike(listings.name, `%${filters.q}%`),
          ilike(listings.description, `%${filters.q}%`)
        )
      );
    }

    if (filters.category) {
      conditions.push(eq(listings.category, filters.category));
    }

    if (filters.state) {
      conditions.push(eq(listings.state, filters.state));
    }

    if (filters.city) {
      conditions.push(eq(listings.city, filters.city));
    }

    return db
      .select()
      .from(listings)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(listings.created_at);
  }

  async getListing(id: string): Promise<Listing | undefined> {
    if (!db) return undefined;
    const listing = await db.select().from(listings).where(eq(listings.id, id)).limit(1);
    return listing[0];
  }

  async createListing(listing: InsertListing & { user_id: string }): Promise<Listing> {
    if (!db) throw new Error("Database not connected.");
    const newListing = await db.insert(listings).values(listing).returning();
    return newListing[0];
  }

  async getAllUsers(): Promise<User[]> {
    if (!db) return [];
    return db.select().from(users).orderBy(users.created_at);
  }

  async updateMembership(userId: string, tier: string): Promise<User | undefined> {
    if (!db) return undefined;
    const updatedUser = await db
      .update(users)
      .set({ membership_tier: tier })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser[0];
  }
}

export const storage = new DrizzleStorage();

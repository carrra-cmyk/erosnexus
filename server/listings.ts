import { Router, Request, Response } from "express";
import { storage } from "./storage";
import { log } from "./index";
import { ensureAuthenticated } from "./auth";
import { insertListingSchema } from "../shared/schema";
import { z } from "zod";

const listingsRouter = Router();

// GET /api/listings - Get all listings
listingsRouter.get("/", async (req: Request, res: Response) => {
  const { q, category, state, city } = req.query;
  const filters: Record<string, string> = {};

  if (q && typeof q === 'string') filters.q = q;
  if (category && typeof category === 'string') filters.category = category;
  if (state && typeof state === 'string') filters.state = state;
  if (city && typeof city === 'string') filters.city = city;

  try {
    const allListings = await storage.getAllListings(filters);
    log(`Fetched ${allListings.length} listings with filters: ${JSON.stringify(filters)}`, "listings");
    res.json(allListings);
  } catch (error) {
    log(`Error fetching all listings: ${error.message}`, "listings");
    res.status(500).json({ message: "Internal server error fetching listings." });
  }
});

// GET /api/listings/:id - Get a single listing
listingsRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const listingId = req.params.id;
    const listing = await storage.getListing(listingId);

    if (!listing) {
      return res.status(404).json({ message: "Listing not found." });
    }

    res.json(listing);
  } catch (error) {
    log(`Error fetching listing ${req.params.id}: ${error.message}`, "listings");
    res.status(500).json({ message: "Internal server error fetching listing." });
  }
});

// POST /api/listings - Create a new listing (Protected)
listingsRouter.post("/", ensureAuthenticated, async (req: Request, res: Response) => {
  try {
    // The user is guaranteed to be authenticated and req.user is available
    const userId = (req.user as any).id;
    
    // Validate the request body against the schema
    const listingData = insertListingSchema.parse(req.body);

    // Combine validated data with user_id
    const newListing = await storage.createListing({
      ...listingData,
      user_id: userId,
      // Default values for verified, vip, reviews_count are handled by Drizzle schema
    });

    log(`New listing created by user ${userId}: ${newListing.id}`, "listings");
    res.status(201).json(newListing);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid listing data.", errors: error.errors });
    }
    log(`Error creating listing: ${error.message}`, "listings");
    res.status(500).json({ message: "Internal server error creating listing." });
  }
});

export default listingsRouter;

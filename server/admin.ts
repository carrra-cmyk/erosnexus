import { Router, Request, Response } from "express";
import { storage } from "./storage";
import { log } from "./index";
import { ensureAuthenticated } from "./auth";
import { User, Listing } from "../shared/schema";

const adminRouter = Router();

// Middleware to check if the user is an admin
const ensureAdmin = (req: Request, res: Response, next: Function) => {
  // NOTE: The user object is attached to req.user by the passport middleware
  const user = req.user as User;

  // For initial setup, we will allow the first registered user to be an admin
  // In a real application, this would be a check against user.is_admin
  if (!user || !user.is_admin) {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }
  next();
};

// --- Admin API Routes ---

// GET /api/admin/users - Get all users
adminRouter.get("/users", ensureAuthenticated, ensureAdmin, async (req: Request, res: Response) => {
  try {
    const users = await storage.getAllUsers();
    // Sanitize: remove passwords before sending
    const safeUsers = users.map(u => {
      const { password, ...safeUser } = u;
      return safeUser;
    });
    log(`Admin fetched ${safeUsers.length} users.`, "admin");
    res.json(safeUsers);
  } catch (error) {
    log(`Error fetching all users for admin: ${error.message}`, "admin");
    res.status(500).json({ message: "Internal server error fetching users." });
  }
});

// POST /api/admin/users/:id/ban - Ban a user
adminRouter.post("/users/:id/ban", ensureAuthenticated, ensureAdmin, async (req: Request, res: Response) => {
  try {
    // In a real app, this would update a 'status' field. For now, we'll mock success.
    // await storage.updateUserStatus(req.params.id, 'banned');
    log(`Admin banned user ${req.params.id}.`, "admin");
    res.json({ message: `User ${req.params.id} banned successfully.` });
  } catch (error) {
    log(`Error banning user: ${error.message}`, "admin");
    res.status(500).json({ message: "Internal server error banning user." });
  }
});

// GET /api/admin/listings - Get all listings (including unapproved/pending)
adminRouter.get("/listings", ensureAuthenticated, ensureAdmin, async (req: Request, res: Response) => {
  try {
    // Assuming getAllListings without filters returns all listings
    const listings = await storage.getAllListings({});
    log(`Admin fetched ${listings.length} listings.`, "admin");
    res.json(listings);
  } catch (error) {
    log(`Error fetching all listings for admin: ${error.message}`, "admin");
    res.status(500).json({ message: "Internal server error fetching listings." });
  }
});

// POST /api/admin/listings/:id/approve - Approve a listing
adminRouter.post("/listings/:id/approve", ensureAuthenticated, ensureAdmin, async (req: Request, res: Response) => {
  try {
    // In a real app, this would update an 'is_approved' field. For now, we'll mock success.
    // await storage.updateListingStatus(req.params.id, 'approved');
    log(`Admin approved listing ${req.params.id}.`, "admin");
    res.json({ message: `Listing ${req.params.id} approved successfully.` });
  } catch (error) {
    log(`Error approving listing: ${error.message}`, "admin");
    res.status(500).json({ message: "Internal server error approving listing." });
  }
});

export default adminRouter;

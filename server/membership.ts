import { Router, Request, Response } from "express";
import { storage } from "./storage";
import { log } from "./index";
import { ensureAuthenticated } from "./auth";
import { z } from "zod";

const membershipRouter = Router();

const upgradeSchema = z.object({
  tier: z.string().min(1),
});

// POST /api/membership/upgrade - Upgrade user's membership tier
membershipRouter.post("/upgrade", ensureAuthenticated, async (req: Request, res: Response) => {
  try {
    const { tier } = upgradeSchema.parse(req.body);
    const userId = (req.user as any).id;

    // NOTE: In a real application, this is where you would integrate a payment gateway (e.g., Stripe).
    // For this implementation, we will simulate a successful payment and update the user's tier.

    const updatedUser = await storage.updateMembership(userId, tier);

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found." });
    }

    log(`User ${userId} upgraded to tier: ${tier}`, "membership");
    // Return the updated user data (without password)
    const { password, ...safeUser } = updatedUser;
    res.json(safeUser);

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid tier provided." });
    }
    log(`Error processing membership upgrade: ${error.message}`, "membership");
    res.status(500).json({ message: "Internal server error processing upgrade." });
  }
});

export default membershipRouter;

import { Router, Request, Response, NextFunction } from "express";
import { storage } from "./storage";
import { insertUserSchema } from "../shared/schema";
import { z } from "zod";
import { log } from "./index";
import { hash, compare } from "bcrypt";
import session from "express-session";
import MemoryStore from "memorystore";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";

// --- Configuration ---

const SALT_ROUNDS = 10;
const SESSION_SECRET = process.env.SESSION_SECRET || "a-very-secret-key";
const SESSION_MAX_AGE = 1000 * 60 * 60 * 24 * 7; // 1 week

// --- Session Store Setup ---

const MemoryStoreInstance = MemoryStore(session);

export const sessionMiddleware = session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: SESSION_MAX_AGE,
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
  },
  store: new MemoryStoreInstance({
    checkPeriod: SESSION_MAX_AGE,
  }),
});

// --- Passport Setup ---

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const user = await storage.getUserByUsername(username);

      if (!user) {
        return done(null, false, { message: "Incorrect username." });
      }

      const passwordMatch = await compare(password, user.password);

      if (!passwordMatch) {
        return done(null, false, { message: "Incorrect password." });
      }

      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }),
);

passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await storage.getUser(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

// --- Auth Router ---

const authRouter = Router();

// POST /api/register
authRouter.post("/register", async (req: Request, res: Response) => {
  try {
    const { username, password } = insertUserSchema.parse(req.body);

    const existingUser = await storage.getUserByUsername(username);
    if (existingUser) {
      return res.status(409).json({ message: "Username already taken." });
    }

    const hashedPassword = await hash(password, SALT_ROUNDS);
    const newUser = await storage.createUser({
      username,
      password: hashedPassword,
    });

    // Automatically log in the user after registration
    req.login(newUser, (err) => {
      if (err) {
        log(`Error logging in after registration: ${err.message}`, "auth");
        return res.status(500).json({ message: "Registration successful, but failed to log in." });
      }
      log(`User registered and logged in: ${newUser.username}`, "auth");
      res.status(201).json({ id: newUser.id, username: newUser.username });
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid input.", errors: error.errors });
    }
    log(`Registration error: ${error.message}`, "auth");
    res.status(500).json({ message: "Internal server error during registration." });
  }
});

// POST /api/login
authRouter.post("/login", (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate("local", (err: any, user: any, info: any) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.status(401).json({ message: info.message });
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      log(`User logged in: ${user.username}`, "auth");
      return res.json({ id: user.id, username: user.username });
    });
  })(req, res, next);
});

// POST /api/logout
authRouter.post("/logout", (req: Request, res: Response, next: NextFunction) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }
      log("User logged out", "auth");
      res.json({ message: "Logged out successfully." });
    });
  });
});

// GET /api/me
authRouter.get("/me", (req: Request, res: Response) => {
  if (req.isAuthenticated()) {
    // req.user is populated by passport.deserializeUser
    const { id, username } = req.user as any;
    return res.json({ id, username, isAuthenticated: true });
  }
  res.json({ isAuthenticated: false });
});

export default authRouter;

// Helper function to ensure user is authenticated
export function ensureAuthenticated(req: Request, res: Response, next: NextFunction) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
}

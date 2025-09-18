import { Router } from "express";
import {
  currentUserHandler,
  loginHandler,
  logoutHandler,
  refreshTokenHandler,
  registerHandler,
} from "../controllers/auth.controller";
import { authenticate } from "../middlewares/auth.middleware";

const authRoutes = Router();

// Authentication Routes
authRoutes.post("/register", registerHandler);
authRoutes.post("/login", loginHandler);
authRoutes.post("/logout", logoutHandler);
authRoutes.get("/refresh", refreshTokenHandler)

// Get current user
authRoutes.get("/current", authenticate, currentUserHandler);

export default authRoutes;

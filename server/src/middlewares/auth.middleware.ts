import mongoose from "mongoose";
import { verifyToken } from "../libs/jwt";

import type { Response, Request, NextFunction } from "express";

declare global {
  namespace Express {
    interface Request {
      userId: mongoose.Types.ObjectId;
    }
  }
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const accessToken = req.cookies.accessToken;

    const payload = verifyToken(accessToken);
    req.userId = payload.userId;
    next();
  } catch (error) {
    const errorMessage = error instanceof Error && error.message;
    res.status(403).json({ message: errorMessage || "Unauthorize" });
  }
};

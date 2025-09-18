import jwt, { JwtPayload, VerifyOptions } from "jsonwebtoken";
import {
  ACCESS_TOKEN_EXPITY,
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
  REFRESH_TOKEN_EXPITY,
} from "../constants/env";
import { Types } from "mongoose";

export const generateAccessToken = (userId: Types.ObjectId): string => {
  return jwt.sign({ userId }, JWT_ACCESS_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPITY,
    subject: "AccessApi",
  });
};

export const generateRefreshToken = (userId: Types.ObjectId): string => {
  return jwt.sign({ userId }, JWT_REFRESH_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPITY,
    subject: "refreshToken",
  });
};

export const verifyToken = (
  token: string,
  options?: VerifyOptions & { secret: string }
) => {
  const { secret = JWT_ACCESS_SECRET, ...verifyOptions } = options || {};
  try {
    const payload = jwt.verify(token, secret, {
      ...verifyOptions,
    }) as JwtPayload;
    return payload;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

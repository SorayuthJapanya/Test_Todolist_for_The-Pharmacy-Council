import * as ms from "ms";

const getENV = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;

  if (value === undefined) {
    throw new Error(`Missing environment variable ${key}`);
  }
  return value;
};

export const NODE_ENV = getENV("NODE_ENV");
export const PORT = getENV("PORT");
export const APP_ORIGIN = getENV("APP_ORIGIN");

export const MONGO_URI = getENV("MONGO_URI");

export const JWT_ACCESS_SECRET = getENV("JWT_ACCESS_SECRET");
export const JWT_REFRESH_SECRET = getENV("JWT_REFRESH_SECRET");
export const ACCESS_TOKEN_EXPITY = getENV(
  "ACCESS_TOKEN_EXPITY"
) as ms.StringValue;
export const REFRESH_TOKEN_EXPITY = getENV(
  "REFRESH_TOKEN_EXPITY"
) as ms.StringValue;

export const CLOUDINARY_CLOUD_NAME = getENV("CLOUDINARY_CLOUD_NAME");
export const CLOUDINARY_API_KEY = getENV("CLOUDINARY_API_KEY");
export const CLOUDINARY_SECRET_KEY = getENV("CLOUDINARY_SECRET_KEY");


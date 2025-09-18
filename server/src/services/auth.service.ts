import UserModel from "../models/user.model";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
} from "../libs/jwt";
import { Types } from "mongoose";
import { JWT_REFRESH_SECRET } from "../constants/env";
import { JwtPayload } from "jsonwebtoken";

export type CreateAccoutParams = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type loginUserParams = {
  email: string;
  password: string;
};

export const createAccout = async (data: CreateAccoutParams) => {
  // Verify Exists email
  const existingEmail = await UserModel.exists({
    email: data.email,
  });
  if (existingEmail) {
    throw new Error("User already exists");
  }

  if (data.password.length < 6) {
    throw new Error("Password must be at least 6 character");
  }

  // Match Password
  if (data.password !== data.confirmPassword) {
    throw new Error("Password do not match");
  }

  // Crate User
  const newUser = await UserModel.create({
    username: data.username,
    email: data.email,
    password: data.password,
  });

  // Generate access token and refresh token for new user
  const accessToken = generateAccessToken(newUser._id as Types.ObjectId);
  const refreshToken = generateRefreshToken(newUser._id as Types.ObjectId);

  return { user: newUser.omitPassword(), accessToken, refreshToken };
};

export const loginUser = async (data: loginUserParams) => {
  // get the user by email
  const user = await UserModel.findOne({ email: data.email });
  if (!user) throw new Error("Invalid credentials");

  // validate password
  const isValid = await user.comparePassword(data.password);
  if (!isValid) throw new Error("Invalid credential");

  // sign access token and refresh token
  const userId = user._id;
  const accessToken = generateAccessToken(userId as Types.ObjectId);
  const refreshToken = generateRefreshToken(userId as Types.ObjectId);

  // return user and token
  return { user: user.omitPassword(), accessToken, refreshToken };
};

export const refreshUserAccessToken = async (val: string) => {
  const payload = verifyToken(val, { secret: JWT_REFRESH_SECRET });
  const accessToken = generateAccessToken(payload.userId);
  return accessToken;
};

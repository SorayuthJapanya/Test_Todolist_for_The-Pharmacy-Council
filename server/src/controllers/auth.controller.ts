import { Request, Response } from "express";
import {
  createAccout,
  loginUser,
  refreshUserAccessToken,
} from "../services/auth.service";
import {
  clearAuthCookie,
  getAccessTokenCookieOptions,
  setAuthCookies,
} from "../utils/cookies";
import { verifyToken } from "../libs/jwt";
import UserModel from "../models/user.model";

type registerType = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type loginType = {
  email: string;
  password: string;
};

export const registerHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const registerData: registerType = req.body;
    if (
      !registerData.username ||
      !registerData.email ||
      !registerData.password ||
      !registerData.confirmPassword
    ) {
      res.status(400).json({ message: "All fields are required" });
    }

    const { user, accessToken, refreshToken } = await createAccout(
      registerData
    );

    setAuthCookies({ res, accessToken, refreshToken });
    res.status(201).json({ message: "Accout created successfully", user });
  } catch (err) {
    console.log("Error in registerHandler controller: ", err);
    const errorMessage = err instanceof Error && err.message;
    res.status(500).json({
      message: errorMessage || "Internal Server Error!!",
    });
  }
};

export const loginHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const loginData: loginType = req.body;
    if (!loginData.email || !loginData.password) {
      res.status(400).json({ message: "All feilds are required" });
    }

    const { user, accessToken, refreshToken } = await loginUser(loginData);
    setAuthCookies({ res, accessToken, refreshToken });

    res.status(200).json({
      message: "Login successfully",
      user,
    });
  } catch (err) {
    console.log("Erro in loginHandler controller: ", err);
    const errorMessage = err instanceof Error && err.message;
    res.status(500).json({
      message: errorMessage || "Internal Server Error!!",
    });
  }
};

export const logoutHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const accessToken = req.cookies.accessToken;
    if (accessToken === undefined) {
      res.status(400).json({ message: "You already logout" });
    }
    // services
    verifyToken(accessToken);
    clearAuthCookie(res);

    res.status(200).json({ message: "Logout succesfully" });
  } catch (err) {
    console.log("Error in logoutHandler controller: ", err);
    const errorMessage = err instanceof Error && err.message;
    res.status(500).json({ message: errorMessage || "Inernal Server Error!!" });
  }
};

export const refreshTokenHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      clearAuthCookie(res)
      res.status(401).json({message: "Unauthorize"})
    }

    const accessToken = await refreshUserAccessToken(refreshToken);

    res
      .status(200)
      .cookie("accessToken", accessToken, getAccessTokenCookieOptions())
      .json({ message: "Access token refreshed" });
  } catch (error) {
    console.log("Error in refreshTokengHandler controller");
    const errorMessage = error instanceof Error && error.message;
    res
      .status(500)
      .json({ message: errorMessage || "Internal Server Error!!" });
  }
};

export const currentUserHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.userId;
    const user = await UserModel.findById(userId);
    if (!user) res.status(401).json({ message: "User not found" });

    res.status(200).json(user?.omitPassword());
  } catch (err) {
    console.log("Error in currentUserHandler controller");
    const errorMessage = err instanceof Error && err.message;
    res
      .status(500)
      .json({ message: errorMessage || "Internal Server Error!!" });
  }
};

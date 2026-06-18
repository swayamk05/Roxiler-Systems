import { StatusCodes } from "http-status-codes";
import { changePassword, loginUser, registerUser } from "../services/authService.js";
import { sendSuccess } from "../utils/apiResponse.js";

const applyAuthCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
};

export const register = async (req, res, next) => {
  try {
    const result = await registerUser({
      ...req.body,
      role: "USER"
    });
    applyAuthCookie(res, result.token);
    sendSuccess(res, "Registration successful", { user: result.user }, StatusCodes.CREATED);
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body.email, req.body.password);
    applyAuthCookie(res, result.token);
    sendSuccess(res, "Login successful", { user: result.user, token: result.token });
  } catch (error) {
    next(error);
  }
};

export const logout = async (_req, res) => {
  res.clearCookie("token");
  sendSuccess(res, "Logout successful");
};

export const changeUserPassword = async (req, res, next) => {
  try {
    await changePassword(req.user.id, req.body.currentPassword, req.body.newPassword);
    sendSuccess(res, "Password changed successfully");
  } catch (error) {
    next(error);
  }
};

export const profile = async (req, res) => {
  sendSuccess(res, "Profile fetched successfully", { user: req.user });
};

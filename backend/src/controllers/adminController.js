import { StatusCodes } from "http-status-codes";
import {
  createAdminUser,
  createStore,
  getAdminDashboard,
  getUserById,
  listStoresForAdmin,
  listUsers
} from "../services/adminService.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const adminDashboard = async (_req, res, next) => {
  try {
    const data = await getAdminDashboard();
    sendSuccess(res, "Admin dashboard fetched successfully", data);
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const user = await createAdminUser(req.body);
    sendSuccess(res, "User created successfully", { user }, StatusCodes.CREATED);
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const result = await listUsers(req.query);
    sendSuccess(res, "Users fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

export const getUserDetails = async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    sendSuccess(res, "User details fetched successfully", { user });
  } catch (error) {
    next(error);
  }
};

export const createAdminStore = async (req, res, next) => {
  try {
    const store = await createStore(req.body);
    sendSuccess(res, "Store created successfully", { store }, StatusCodes.CREATED);
  } catch (error) {
    next(error);
  }
};

export const getStores = async (req, res, next) => {
  try {
    const result = await listStoresForAdmin(req.query);
    sendSuccess(res, "Stores fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

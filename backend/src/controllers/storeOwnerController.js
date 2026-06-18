import { getStoreOwnerDashboard, getStoreOwnerRatings } from "../services/storeOwnerService.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const dashboard = async (req, res, next) => {
  try {
    const data = await getStoreOwnerDashboard(req.user.id);
    sendSuccess(res, "Store owner dashboard fetched successfully", data);
  } catch (error) {
    next(error);
  }
};

export const ratings = async (req, res, next) => {
  try {
    const data = await getStoreOwnerRatings(req.user.id);
    sendSuccess(res, "Store owner ratings fetched successfully", { items: data });
  } catch (error) {
    next(error);
  }
};

import { StatusCodes } from "http-status-codes";
import { createRating, listStores, searchStores, updateRating } from "../services/storeService.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const getStores = async (req, res, next) => {
  try {
    const result = await listStores(req.query, req.user.id);
    sendSuccess(res, "Stores fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

export const searchStoreList = async (req, res, next) => {
  try {
    const result = await searchStores(req.query, req.user.id);
    sendSuccess(res, "Store search fetched successfully", result);
  } catch (error) {
    next(error);
  }
};

export const submitRating = async (req, res, next) => {
  try {
    const rating = await createRating({
      userId: req.user.id,
      storeId: req.body.storeId,
      rating: Number(req.body.rating)
    });
    sendSuccess(res, "Rating submitted successfully", { rating }, StatusCodes.CREATED);
  } catch (error) {
    next(error);
  }
};

export const editRating = async (req, res, next) => {
  try {
    const rating = await updateRating({
      ratingId: req.params.id,
      userId: req.user.id,
      rating: Number(req.body.rating)
    });
    sendSuccess(res, "Rating updated successfully", { rating });
  } catch (error) {
    next(error);
  }
};

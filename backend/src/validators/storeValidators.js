import { param, query } from "express-validator";
import { paginationValidators } from "./commonValidators.js";

export const storesQueryValidator = [
  ...paginationValidators,
  query("sortBy").optional().isIn(["name", "createdAt"]).withMessage("Sort by must be name or createdAt"),
  query("sortOrder").optional().isIn(["asc", "desc"]).withMessage("Sort order must be asc or desc")
];

export const ratingIdParamValidator = [param("id").isString().notEmpty().withMessage("Rating id is required")];

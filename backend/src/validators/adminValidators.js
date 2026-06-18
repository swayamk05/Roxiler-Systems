import { body, param, query } from "express-validator";
import {
  addressValidator,
  emailValidator,
  nameValidator,
  paginationValidators,
  passwordValidator,
  roleValidator
} from "./commonValidators.js";

export const createUserValidator = [
  nameValidator(),
  emailValidator(),
  addressValidator(),
  passwordValidator(),
  roleValidator
];

export const createStoreValidator = [
  nameValidator("name"),
  emailValidator("email"),
  addressValidator("address"),
  body("password")
    .optional({ nullable: true, checkFalsy: true })
    .isLength({ min: 8, max: 16 })
    .withMessage("Password must be between 8 and 16 characters")
    .matches(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/)
    .withMessage("Password must include one uppercase letter and one special character"),
  body("ownerId").optional({ nullable: true }).isString().withMessage("Owner id must be a string")
];

export const adminUsersQueryValidator = [
  ...paginationValidators,
  query("role").optional().isIn(["ADMIN", "USER", "STORE_OWNER"]).withMessage("Invalid role"),
  query("sortBy")
    .optional()
    .isIn(["name", "email", "role", "createdAt"])
    .withMessage("Sort by must be name, email, role, or createdAt"),
  query("sortOrder").optional().isIn(["asc", "desc"]).withMessage("Sort order must be asc or desc")
];

export const adminStoresQueryValidator = [
  ...paginationValidators,
  query("sortBy").optional().isIn(["name", "email", "createdAt"]).withMessage("Invalid sort field"),
  query("sortOrder").optional().isIn(["asc", "desc"]).withMessage("Sort order must be asc or desc")
];

export const userIdParamValidator = [param("id").isString().notEmpty().withMessage("User id is required")];

import { body, query } from "express-validator";

const passwordPattern = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

export const nameValidator = (field = "name") =>
  body(field)
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage("Name must be between 20 and 60 characters");

export const addressValidator = (field = "address") =>
  body(field)
    .trim()
    .isLength({ min: 1, max: 400 })
    .withMessage("Address must be between 1 and 400 characters");

export const emailValidator = (field = "email") =>
  body(field).trim().isEmail().withMessage("Email must be valid").normalizeEmail();

export const passwordValidator = (field = "password") =>
  body(field)
    .isLength({ min: 8, max: 16 })
    .withMessage("Password must be between 8 and 16 characters")
    .matches(passwordPattern)
    .withMessage("Password must include one uppercase letter and one special character");

export const roleValidator = body("role")
  .isIn(["ADMIN", "USER", "STORE_OWNER"])
  .withMessage("Role must be ADMIN, USER, or STORE_OWNER");

export const ratingValidator = body("rating")
  .isInt({ min: 1, max: 5 })
  .withMessage("Rating must be an integer between 1 and 5");

export const paginationValidators = [
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be a positive integer"),
  query("pageSize").optional().isInt({ min: 1, max: 50 }).withMessage("Page size must be between 1 and 50")
];

import { body } from "express-validator";
import {
  addressValidator,
  emailValidator,
  nameValidator,
  passwordValidator
} from "./commonValidators.js";

export const registerValidator = [
  nameValidator(),
  emailValidator(),
  addressValidator(),
  passwordValidator()
];

export const loginValidator = [emailValidator(), body("password").notEmpty().withMessage("Password is required")];

export const changePasswordValidator = [
  body("currentPassword").notEmpty().withMessage("Current password is required"),
  passwordValidator("newPassword")
];

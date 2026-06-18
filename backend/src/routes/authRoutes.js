import { Router } from "express";
import {
  changeUserPassword,
  login,
  logout,
  profile,
  register
} from "../controllers/authController.js";
import { authenticate } from "../middlewares/authenticate.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import {
  changePasswordValidator,
  loginValidator,
  registerValidator
} from "../validators/authValidators.js";

const router = Router();

router.post("/register", registerValidator, validateRequest, register);
router.post("/login", loginValidator, validateRequest, login);
router.post("/logout", authenticate, logout);
router.post("/change-password", authenticate, changePasswordValidator, validateRequest, changeUserPassword);
router.get("/profile", authenticate, profile);

export default router;

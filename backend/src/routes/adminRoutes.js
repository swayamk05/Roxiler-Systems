import { Router } from "express";
import {
  adminDashboard,
  createAdminStore,
  createUser,
  getStores,
  getUserDetails,
  getUsers
} from "../controllers/adminController.js";
import { authenticate } from "../middlewares/authenticate.js";
import { authorizeAdmin } from "../middlewares/authorize.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import {
  adminStoresQueryValidator,
  adminUsersQueryValidator,
  createStoreValidator,
  createUserValidator,
  userIdParamValidator
} from "../validators/adminValidators.js";

const router = Router();

router.use(authenticate, authorizeAdmin);

router.get("/dashboard", adminDashboard);
router.post("/users", createUserValidator, validateRequest, createUser);
router.get("/users", adminUsersQueryValidator, validateRequest, getUsers);
router.get("/users/:id", userIdParamValidator, validateRequest, getUserDetails);
router.post("/stores", createStoreValidator, validateRequest, createAdminStore);
router.get("/stores", adminStoresQueryValidator, validateRequest, getStores);

export default router;

import { Router } from "express";
import { dashboard, ratings } from "../controllers/storeOwnerController.js";
import { authenticate } from "../middlewares/authenticate.js";
import { authorizeStoreOwner } from "../middlewares/authorize.js";

const router = Router();

router.use(authenticate, authorizeStoreOwner);

router.get("/dashboard", dashboard);
router.get("/ratings", ratings);

export default router;

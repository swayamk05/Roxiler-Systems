import { Router } from "express";
import { getStores, searchStoreList } from "../controllers/storeController.js";
import { authenticate } from "../middlewares/authenticate.js";
import { authorizeUser } from "../middlewares/authorize.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { storesQueryValidator } from "../validators/storeValidators.js";

const router = Router();

router.use(authenticate, authorizeUser);

router.get("/", storesQueryValidator, validateRequest, getStores);
router.get("/search", storesQueryValidator, validateRequest, searchStoreList);

export default router;

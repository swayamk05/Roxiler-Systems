import { Router } from "express";
import { body } from "express-validator";
import { editRating, submitRating } from "../controllers/storeController.js";
import { authenticate } from "../middlewares/authenticate.js";
import { authorizeUser } from "../middlewares/authorize.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { ratingValidator } from "../validators/commonValidators.js";
import { ratingIdParamValidator } from "../validators/storeValidators.js";

const router = Router();

router.use(authenticate, authorizeUser);

router.post("/", [body("storeId").isString().notEmpty().withMessage("Store id is required"), ratingValidator], validateRequest, submitRating);
router.put("/:id", [...ratingIdParamValidator, ratingValidator], validateRequest, editRating);

export default router;

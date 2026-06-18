import { AppError } from "../utils/appError.js";

const authorize = (...roles) => (req, _res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new AppError("You are not authorized to access this resource", 403));
  }

  return next();
};

export const authorizeAdmin = authorize("ADMIN");
export const authorizeUser = authorize("USER");
export const authorizeStoreOwner = authorize("STORE_OWNER");
export const authorizeRoles = authorize;

import { Prisma } from "@prisma/client";
import { sendError } from "../utils/apiResponse.js";

export const notFoundHandler = (_req, res) => sendError(res, "Route not found", 404);

export const errorHandler = (error, _req, res, _next) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return sendError(res, "A unique field already exists", 409);
    }
  }

  if (error.statusCode) {
    return sendError(res, error.message, error.statusCode);
  }

  console.error(error);
  return sendError(res, "Internal server error", 500);
};

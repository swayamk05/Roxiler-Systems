import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/appError.js";
import { parsePagination, parseSort } from "../utils/query.js";

const listStoresInternal = async (query, userId) => {
  const { page, pageSize, skip, take } = parsePagination(query);
  const { sortBy, sortOrder } = parseSort(query, ["name", "createdAt"], "createdAt");
  const search = query.search?.trim();

  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { address: { contains: search, mode: "insensitive" } }
        ]
      }
    : {};

  const [items, total] = await Promise.all([
    prisma.store.findMany({
      where,
      skip,
      take,
      orderBy: { [sortBy]: sortOrder },
      include: {
        ratings: true
      }
    }),
    prisma.store.count({ where })
  ]);

  return {
    items: items.map((store) => {
      const myRating = store.ratings.find((rating) => rating.userId === userId);
      const averageRating = store.ratings.length
        ? Number((store.ratings.reduce((sum, item) => sum + item.rating, 0) / store.ratings.length).toFixed(2))
        : null;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        overallRating: averageRating,
        mySubmittedRating: myRating?.rating ?? null,
        myRatingId: myRating?.id ?? null
      };
    }),
    pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) || 1 }
  };
};

export const listStores = (query, userId) => listStoresInternal(query, userId);
export const searchStores = (query, userId) => listStoresInternal(query, userId);

export const createRating = async ({ userId, storeId, rating }) => {
  const existing = await prisma.rating.findUnique({
    where: {
      userId_storeId: {
        userId,
        storeId
      }
    }
  });

  if (existing) {
    throw new AppError("You have already rated this store. Please update your rating instead.", 409);
  }

  return prisma.rating.create({
    data: { userId, storeId, rating }
  });
};

export const updateRating = async ({ ratingId, userId, rating }) => {
  const existing = await prisma.rating.findUnique({ where: { id: ratingId } });

  if (!existing) {
    throw new AppError("Rating not found", 404);
  }

  if (existing.userId !== userId) {
    throw new AppError("You can update only your own rating", 403);
  }

  return prisma.rating.update({
    where: { id: ratingId },
    data: { rating }
  });
};

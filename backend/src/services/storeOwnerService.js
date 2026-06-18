import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/appError.js";

const getOrCreateStoreForOwner = async (userId) => {
  const existingStore = await prisma.store.findUnique({
    where: { ownerId: userId },
    include: {
      ratings: true
    }
  });

  if (existingStore) {
    return existingStore;
  }

  const owner = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true
    }
  });

  if (!owner || owner.role !== "STORE_OWNER") {
    throw new AppError("Store owner account not found", 404);
  }

  const conflictingStore = await prisma.store.findUnique({
    where: { email: owner.email }
  });

  if (conflictingStore) {
    throw new AppError("A store with this email already exists and must be assigned manually", 409);
  }

  return prisma.store.create({
    data: {
      name: owner.name,
      email: owner.email,
      address: owner.address,
      ownerId: owner.id
    },
    include: {
      ratings: true
    }
  });
};

export const getStoreOwnerDashboard = async (userId) => {
  const store = await getOrCreateStoreForOwner(userId);

  const averageRating = store.ratings.length
    ? Number((store.ratings.reduce((sum, item) => sum + item.rating, 0) / store.ratings.length).toFixed(2))
    : null;

  return {
    store: {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address
    },
    averageRating,
    totalRatings: store.ratings.length
  };
};

export const getStoreOwnerRatings = async (userId) => {
  const store = await getOrCreateStoreForOwner(userId);

  const ratings = await prisma.rating.findMany({
    where: { storeId: store.id },
    include: {
      user: {
        select: {
          name: true,
          email: true
        }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return ratings.map((item) => ({
    id: item.id,
    userName: item.user.name,
    userEmail: item.user.email,
    rating: item.rating,
    createdAt: item.createdAt
  }));
};

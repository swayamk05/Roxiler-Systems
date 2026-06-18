import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/appError.js";
import { hashPassword } from "../utils/password.js";
import { parsePagination, parseSort } from "../utils/query.js";

export const getAdminDashboard = async () => {
  const [users, admins, stores, ratings] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: "ADMIN" } }),
    prisma.store.count(),
    prisma.rating.count()
  ]);

  return {
    totalUsers: users,
    totalAdmins: admins,
    totalStores: stores,
    totalRatings: ratings
  };
};

export const createAdminUser = async (payload) => {
  const existing = await prisma.user.findUnique({ where: { email: payload.email } });
  if (existing) {
    throw new AppError("Email is already registered", 409);
  }

  if (payload.role === "STORE_OWNER") {
    const existingStore = await prisma.store.findUnique({ where: { email: payload.email } });

    if (existingStore) {
      throw new AppError("A store with this email already exists", 409);
    }
  }

  const hashedPassword = await hashPassword(payload.password);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        ...payload,
        password: hashedPassword
      },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (payload.role === "STORE_OWNER") {
      await tx.store.create({
        data: {
          name: payload.name,
          email: payload.email,
          address: payload.address,
          ownerId: user.id
        }
      });
    }

    return user;
  });
};

export const createStore = async ({ ownerId, password, ...payload }) => {
  if (ownerId) {
    const owner = await prisma.user.findUnique({ where: { id: ownerId } });
    if (!owner || owner.role !== "STORE_OWNER") {
      throw new AppError("Store owner must be a valid STORE_OWNER user", 400);
    }
  }

  const existingUser = await prisma.user.findUnique({ where: { email: payload.email } });
  if (existingUser) {
    throw new AppError("A user with this email already exists", 409);
  }

  const existingStore = await prisma.store.findUnique({ where: { email: payload.email } });
  if (existingStore) {
    throw new AppError("A store with this email already exists", 409);
  }

  if (password && !ownerId) {
    const hashedPassword = await hashPassword(password);

    return prisma.$transaction(async (tx) => {
      const owner = await tx.user.create({
        data: {
          name: payload.name,
          email: payload.email,
          address: payload.address,
          password: hashedPassword,
          role: "STORE_OWNER"
        },
        select: {
          id: true,
          name: true,
          email: true,
          address: true,
          role: true,
          createdAt: true,
          updatedAt: true
        }
      });

      return tx.store.create({
        data: {
          ...payload,
          ownerId: owner.id
        },
        include: {
          owner: {
            select: { id: true, name: true, email: true }
          }
        }
      });
    });
  }

  return prisma.store.create({
    data: {
      ...payload,
      ownerId: ownerId || null
    },
    include: {
      owner: {
        select: { id: true, name: true, email: true }
      }
    }
  });
};

export const listUsers = async (query) => {
  const { page, pageSize, skip, take } = parsePagination(query);
  const { sortBy, sortOrder } = parseSort(query, ["name", "email", "role", "createdAt"], "createdAt");
  const search = query.search?.trim();

  const where = {
    AND: [
      query.role ? { role: query.role } : {},
      search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
              { address: { contains: search, mode: "insensitive" } }
            ]
          }
        : {},
      query.name ? { name: { contains: query.name, mode: "insensitive" } } : {},
      query.email ? { email: { contains: query.email, mode: "insensitive" } } : {},
      query.address ? { address: { contains: query.address, mode: "insensitive" } } : {}
    ]
  };

  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take,
      orderBy: { [sortBy]: sortOrder },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true
      }
    }),
    prisma.user.count({ where })
  ]);

  return {
    items,
    pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) || 1 }
  };
};

export const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true,
      ownedStore: {
        include: {
          ratings: {
            select: { rating: true }
          }
        }
      }
    }
  });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const averageStoreRating =
    user.ownedStore?.ratings.length
      ? Number(
          (
            user.ownedStore.ratings.reduce((sum, item) => sum + item.rating, 0) /
            user.ownedStore.ratings.length
          ).toFixed(2)
        )
      : null;

  return {
    ...user,
    averageStoreRating
  };
};

export const listStoresForAdmin = async (query) => {
  const { page, pageSize, skip, take } = parsePagination(query);
  const { sortBy, sortOrder } = parseSort(query, ["name", "email", "createdAt"], "createdAt");
  const search = query.search?.trim();

  const where = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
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
        owner: { select: { id: true, name: true, email: true } },
        ratings: { select: { rating: true } }
      }
    }),
    prisma.store.count({ where })
  ]);

  return {
    items: items.map((store) => ({
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      owner: store.owner,
      averageRating: store.ratings.length
        ? Number((store.ratings.reduce((sum, item) => sum + item.rating, 0) / store.ratings.length).toFixed(2))
        : null
    })),
    pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) || 1 }
  };
};

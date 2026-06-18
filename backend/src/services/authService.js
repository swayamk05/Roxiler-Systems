import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/appError.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import { signToken } from "../utils/jwt.js";

const safeUserSelect = {
  id: true,
  name: true,
  email: true,
  address: true,
  role: true,
  createdAt: true,
  updatedAt: true
};

export const registerUser = async (payload) => {
  const existing = await prisma.user.findUnique({ where: { email: payload.email } });
  if (existing) {
    throw new AppError("Email is already registered", 409);
  }

  const user = await prisma.user.create({
    data: {
      ...payload,
      password: await hashPassword(payload.password)
    },
    select: safeUserSelect
  });

  return {
    user,
    token: signToken({ userId: user.id, role: user.role })
  };
};

export const loginUser = async (email, password) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await comparePassword(password, user.password))) {
    throw new AppError("Invalid email or password", 401);
  }

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    },
    token: signToken({ userId: user.id, role: user.role })
  };
};

export const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user || !(await comparePassword(currentPassword, user.password))) {
    throw new AppError("Current password is incorrect", 400);
  }

  await prisma.user.update({
    where: { id: userId },
    data: { password: await hashPassword(newPassword) }
  });
};

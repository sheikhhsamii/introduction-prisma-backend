import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";

export const checkUserExist = async (email) => {
  const existUser = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });
  return existUser;
};

export const hashingPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);
  return hashPassword;
};

export const comparePassword = async (password, hashPassword) => {
  const isMatch = await bcrypt.compare(password, hashPassword);
  return isMatch;
};

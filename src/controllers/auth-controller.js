import { prisma } from "../config/db.js";
import {
  checkUserExist,
  comparePassword,
  hashingPassword,
} from "../services/user-services.js";
import generateToken from "../utils/generate-token.js";

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existUser = await checkUserExist(email);
    if (existUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashPassword = await hashingPassword(password);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword,
      },
    });
    const token = generateToken(user.id, res);
    if (user) {
      return res.status(201).json({
        user: {
          id: user.id,
          name,
          email,
        },
        token,
        message: "User registered successfully",
      });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const existUser = await checkUserExist(email);
    if (!existUser) {
      return res.status(404).json({ message: "User not found" });
    }
    const isMatch = await comparePassword(password, existUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const token = generateToken(existUser.id, res);
    return res.status(200).json({
      user: {
        id: existUser.id,
        name: existUser.name,
        email: existUser.email,
      },
      token,
      message: "User logged in successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const logout = async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  return res.status(200).json({ message: "User logged out successfully" });
};

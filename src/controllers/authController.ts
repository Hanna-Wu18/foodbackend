import type { Request, Response } from "express";
import prisma from "../utils/prima.js";
import bcrypt from "bcrypt";

export const login = async (req: Request, res: Response) => {
  const { us_email, us_password } = req.body;

  try {
    // cek apakah email ada di database
    const user = await prisma.user.findUnique({
      where: { us_email },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // validasi password
    const isPasswordValid = await bcrypt.compare(us_password, user.us_password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // kalau sukses
    res.status(200).json({
      message: "Login success",
      user: {
        id: user.id,
        us_name: user.us_name,
        us_email: user.us_email,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
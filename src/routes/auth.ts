import { Router } from "express";
import prisma from "../utils/prima.js";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const { us_name, us_email, us_password } = req.body;

    if (!us_name || !us_email || !us_password) {
      return res.status(400).json({ message: "所有欄位都必填" });
    }

    // cek apakah email sudah ada
    const existingUser = await prisma.users.findUnique({
      where: { us_email }
    });

    if (existingUser) {
      return res.status(400).json({ message: "Email 已經註冊過" });
    }

    // insert user baru
    await prisma.users.create({
      data: {
        us_name,
        us_email,
        us_password
      }
    });

    return res.json({ message: "註冊成功" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "伺服器錯誤" });
  }
});

export default router;
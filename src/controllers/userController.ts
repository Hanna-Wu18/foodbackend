import type { Request, Response } from "express";
import prisma from "../utils/prima.js";
import bcrypt from "bcryptjs";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { us_name, us_email, us_password } = req.body;

    // Cek email sudah terdaftar
    const existing = await prisma.users.findUnique({
      where: { us_email },
    });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Hash password sebelum simpan
    const hashedPassword = await bcrypt.hash(us_password, 10);

    // Simpan user
    const newUser = await prisma.users.create({
      data: {
        us_name,
        us_email,
        us_password: hashedPassword, // simpan hash, bukan plain text
      },
    });

    res.json({ message: "Registrasi success" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: " server have problem", detail: error });
  }
};














// import type { Request, Response } from "express";
// import prisma from "../utils/prima.js";

// // Register user


// export const registerUser = async (req: Request, res: Response) => {
//   try {
//     const { us_name, us_email, us_password } = req.body;
//     // ... proses register
//   } catch (error) {
//     console.error(error); // <-- log error ke console
//     res.status(500).json({
//       message: "Terjadi kesalahan server",
//       detail: error, // optional, hanya untuk development
//     });
//   }
// };
// export const registerUser = async (req: Request, res: Response) => {
//   try {
//     const { us_name, us_email, us_password } = req.body;

//     const existing = await prisma.users.findUnique({
//       where: { us_email },
//     });
//     if (existing) {
//       return res.status(400).json({ message: "Email sudah terdaftar" });
//     }

//     const newUser = await prisma.users.create({
//       data: { us_name, us_email, us_password },
//     });

//     res.json({ message: "Registrasi berhasil", user: newUser });
//   } catch (error) {
//     res.status(500).json({ message: "Terjadi kesalahan server" });
//   }
// };
import { Router } from "express";
import { registerUser } from "../controllers/userController.js";

const router = Router();

// POST /api/register
router.post("/register", registerUser);

export default router;
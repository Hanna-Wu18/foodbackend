import { Router } from "express";
import { registerUser, loginUser } from "../controllers/userController.js";

const router = Router();

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

export default router;



// import { Router } from "express";
// import { registerUser } from "../controllers/userController.js";

// const router = Router();

// // POST /api/register
// router.post("/register", registerUser);

// export default router;
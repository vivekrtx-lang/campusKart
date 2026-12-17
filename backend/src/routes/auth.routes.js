import express from "express";
import {
  registerUser,
  loginUser,
  logOutUser,
} from "../controllers/auth.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

// express.Router() ek mini-app banata hai jisme auth se jude saare routes rahenge
const router = express.Router();

// Public routes (inko koi bhi hit kar sakta hai)
router.post("/register", registerUser); // POST /api/auth/register
router.post("/login", loginUser);       // POST /api/auth/login
router.post("/logout", logOutUser);     // POST /api/auth/logout

// Protected route (sirf logged-in user ke liye)
// Pehle verifyJWT chalega -> agar wo next() call karega, tabhi (req, res) wala function chalega
// router.get("/me", verifyJWT, (req, res) => {
//   return res.status(200).json({
//     success: true,
//     user: req.user, // Ye verifyJWT middleware ne set kiya tha
//   });
// });

export default router;
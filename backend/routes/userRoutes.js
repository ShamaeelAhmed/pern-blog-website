import express from "express";
import {
  loginUser,
  registerUser,
  updateUser,
  verifyUser,
  sendMessageToAuthor,
  googleAuth,
} from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// /api/users
router.post("/", registerUser);
router.get("/", loginUser);
router.put("/", protect, updateUser);
router.put("/verify", protect, verifyUser);
router.post("/message", protect, sendMessageToAuthor)
router.post("/auth/google", googleAuth)
// router.delete("/", deleteUser) For Admin Only

export default router;

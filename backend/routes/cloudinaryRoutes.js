import express from "express";
import protect from "../middleware/authMiddleware.js";

import { generateSignature } from "../controllers/cloudinaryControllers.js";

const router = express.Router();

router.get("/", protect, generateSignature);

export default router;

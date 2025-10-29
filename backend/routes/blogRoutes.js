import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  retrieveBlogs,
  retrieveBlog,
  createBlog,
  deleteBlog,
  retrieveLikes,
  toggleLike,
  retrieveComments,
  createComment,
  deleteComment,
  retrieveReplies,
  createReply,
  deleteReply,
  retrieveUserBlogs,
  retrievePendingBlogs,
  retrieveLatestBlogs,
  verifyBlog,
} from "../controllers/blogController.js";

const router = express.Router();

router.get("/pending/:limit", protect, retrievePendingBlogs);
router.get("/latest", retrieveLatestBlogs);
router.get("/user/:userId", retrieveUserBlogs);
router.post("/", protect, createBlog);
router.get("/:limit", retrieveBlogs);
router.get("/blog/:id", retrieveBlog);
router.post("/verify/:id", protect, verifyBlog);
router.delete("/:id", protect, deleteBlog); // Add the limiting to the comments, the pending blogs(Admin Page).

router.post("/likes/:id", protect, toggleLike);
router.get("/likes/:id", retrieveLikes);

router.get("/comments/:id/:limit", retrieveComments);
router.post("/comments/:id", protect, createComment);
router.delete("/comments/:commentId", protect, deleteComment);

router.get("/replies/:commentId", retrieveReplies);
router.post("/replies/:commentId", protect, createReply);
router.delete("/replies/:replyId", protect, deleteReply);

export default router;

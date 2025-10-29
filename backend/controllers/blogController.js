import asyncHandler from "express-async-handler";
import { sql } from "../config/db.js";

import { checkBlogExists } from "../lib/blogHelpers.js";

// @ GET: /api/blogs/pending
// @Function: Retrieves all pending blogs
// @ PROTECTED and ADMIN ONLY
export const retrievePendingBlogs = asyncHandler(async (req, res) => {
  const limit = Number(req.params.limit) || 10;
  if (!req.user.isadmin) {
    res.status(403);
    throw new Error("Forbidden");
  }

  const pendingBlogs =
    await sql`SELECT id, verified, title, description, image FROM blogs WHERE verified=FALSE LIMIT ${limit}`;

  res.status(200).json(pendingBlogs);
});

// @ POST: /api/blogs/verify/:id
// @Function: Verifies the blog
// @ PROTECTED and ADMIN ONLY
export const verifyBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const blogExists = await checkBlogExists(id);
  if (blogExists.status !== 200) {
    res.status(blogExists.status);
    throw new Error(blogExists.message);
  }

  if (!req.user.isadmin) {
    res.status(403);
    throw new Error("Forbidden");
  }

  const pendingBlogs =
    await sql`UPDATE blogs SET verified=TRUE WHERE id=${id} RETURNING id, title, description, verified`;

  res.status(200).json({ message: "Blog verified successfully!" });
});

// @ GET: /api/blogs/:limit
// @Function: Retrieves all the Blogs
export const retrieveBlogs = asyncHandler(async (req, res) => {
  const limit = Number(req.params.limit) || 10;
  const blogs =
    await sql`SELECT id, title, description, image FROM blogs WHERE verified=TRUE LIMIT ${limit}`;
  res.status(200).json(blogs);
});

// @ GET: /api/blogs/latest
// @Function: Retrieves all the latest Blogs
export const retrieveLatestBlogs = asyncHandler(async (req, res) => {
  const blogs =
    await sql`SELECT id, title, description, image FROM blogs WHERE verified=TRUE ORDER BY created_at DESC LIMIT 5`;
  res.status(200).json(blogs);
});

// @ GET: /api/blogs/:id
// @Function: Retrieves a single blog
export const retrieveBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!id) {
    res.status(400);
    throw new Error("Please enter an id");
  }
  const blogExists = await checkBlogExists(id);
  if (blogExists.status !== 200) {
    res.status(blogExists.status);
    throw new Error(blogExists.message);
  }

  try {
    const blog =
      await sql`SELECT blogs.id, blogs.title, blogs.description, blogs.body, blogs.image, users.name AS author FROM blogs 
    JOIN users ON blogs.user_id = users.id
    WHERE blogs.id = ${id}`;

    res.status(200).json(blog[0]);
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

// @ POST: /api/blogs/
// @Function: Creates a new Blog
// @ PROTECTED
export const createBlog = asyncHandler(async (req, res) => {
  const { title, description, image, body } = req.body;
  if (!req.user.verified) {
    res.status(403);
    throw new Error("User must be verified first");
  }

  if (!title || !body) {
    res.status(400);
    throw new Error("Please enter all the fields");
  }
  try {
    await sql`
      INSERT INTO blogs (user_id, title, description, image, body)
      VALUES (${
        req.user.id
      }, ${title}, ${description}, ${image}, ${JSON.stringify(body)})
      `;
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }

  res.status(201).json({ message: "Blog created successfully!" });
});

// @ DELETE: /api/blogs/:id
// @Function: Deletes a blog
// @ PROTECTED
export const deleteBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!req.user.verified) {
    res.status(403);
    throw new Error("User must be verified first");
  }

  if (!req.user.isadmin) {
    res.status(403);
    throw new Error("Forbidden");
  }

  const blogExists = await checkBlogExists(id);

  if (blogExists.status !== 200) {
    res.json(blogExists.status);
    throw new Error(blogExists.message);
  }

  if (!req.user.isadmin) {
    res.status(403);
    throw new Error("Forbidden");
  }

  if (!id) {
    res.status(400);
    throw new Error("Please enter an id");
  }
  try {
    await sql`DELETE FROM blogs WHERE id=${id}`;
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }

  res.status(200).json({ message: "Blog Deleted Successfully" });
});

// @ GET: /api/blogs/user/:userId
// @Function: Retrieves all the blogs of a certain user email given
export const retrieveUserBlogs = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  if (!userId) {
    res.status(400);
    throw new Error("Please enter all the fields");
  }

  const userExists = await sql`SELECT id, name FROM users WHERE id=${userId}`;

  if (userExists.length === 0) {
    res.status(404);
    throw new Error("User not found");
  }

  try {
    const userBlogs =
      await sql`SELECT * FROM blogs WHERE user_id = ${userExists[0].id} AND verified=TRUE`;
    res.status(200).json(userBlogs);
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

export const toggleLike = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!req.user.verified) {
    res.status(403);
    throw new Error("User must be verified first");
  }

  const blogExists = await checkBlogExists(id);

  if (blogExists.status !== 200) {
    res.status(blogExists.status);
    throw new Error(blogExists.message);
  }

  const likeExists = await sql`SELECT * FROM likes 
  WHERE blog_id=${id} AND user_id=${req.user.id}`;

  try {
    if (likeExists.length === 0) {
      await sql`INSERT INTO likes (blog_id, user_id)
      VALUES (${id}, ${req.user.id})`;
      return res.status(200).json({ message: "Like added successfully" });
    }

    await sql`DELETE FROM likes where blog_id=${id} AND user_id=${req.user.id}`;
    return res.status(200).json({ message: "Like removed successfully" });
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

export const retrieveLikes = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!id) {
    res.status(400);
    throw new Error("Please enter an id");
  }

  const blogExists = await checkBlogExists(id);

  if (blogExists.status !== 200) {
    res.status(blogExists.status);
    throw new Error(blogExists.message);
  }

  try {
    const likes =
      await sql`SELECT likes.id, likes.blog_id, likes.user_id, users.name FROM likes 
    JOIN users ON likes.user_id = users.id
     WHERE blog_id = ${id}`;
    res.status(200).json(likes);
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

export const retrieveComments = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const limit = Number(req.params.limit) || 10;

  if (!id) {
    res.status(400);
    throw new Error("Please enter all the required fields");
  }
  const blogExists = await checkBlogExists(id);
  if (blogExists.status !== 200) {
    res.status(blogExists.status);
    throw new Error(blogExists.response);
  }

  try {
    const comments =
      await sql`SELECT comments.id, comments.comment, comments.blog_id, comments.user_id, comments.created_at, users.name AS author, users.email, users.picture FROM comments JOIN users ON comments.user_id = users.id WHERE blog_id = ${id} LIMIT ${limit}`;

    res.status(200).json(comments);
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

export const createComment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { comment } = req.body;

  if (!req.user.verified) {
    res.status(403);
    throw new Error("User must be verified first");
  }

  if (!comment) {
    res.status(400);
    throw new Error("Please include all the fields");
  }

  const blogExists = await checkBlogExists(id);
  if (blogExists.status !== 200) {
    res.status(blogExists.status);
    throw new Error(blogExists.message);
  }

  try {
    await sql`INSERT INTO comments (blog_id, user_id, comment) VALUES (${id}, ${req.user.id}, ${comment})`;
    return res.status(201).json({ message: "Comment added successfully" });
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

export const deleteComment = asyncHandler(async (req, res) => {
  const { commentId } = req.params;

  if (!req.user.verified) {
    res.status(403);
    throw new Error("User must be verified first");
  }

  if (!commentId) {
    res.status(404);
    throw new Error("Please enter all the required fields");
  }

  const commentExists =
    await sql`SELECT id, comment, user_id FROM comments WHERE id = ${commentId}`;

  if (commentExists.length === 0) {
    res.status(404);
    throw new Error("Comment not found");
  }

  if (commentExists[0].user_id !== req.user.id) {
    res.status(403);
    throw new Error("Forbidden");
  }

  try {
    await sql`DELETE FROM comments WHERE id = ${commentId}`;
    res.status(201).json({ message: "Comment deleted successfully" });
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

export const createReply = asyncHandler(async (req, res) => {
  const { commentId } = req.params;
  const { reply } = req.body;

  if (!req.user.verified) {
    res.status(403);
    throw new Error("User must be verified first");
  }

  if (!reply || !commentId) {
    res.status(404);
    throw new Error("Please enter all the required fields");
  }

  const commentExists =
    await sql`SELECT id FROM comments where id = ${commentId}`;

  if (commentExists.length === 0) {
    res.status(404);
    throw new Error("Reply not found");
  }

  try {
    await sql`INSERT INTO replies (comment_id, user_id, reply) VALUES (${commentId}, ${req.user.id}, ${reply})`;
    res.status(201).json({ message: "Reply added successfully" });
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

export const retrieveReplies = asyncHandler(async (req, res) => {
  const { commentId } = req.params;

  if (!commentId) {
    res.status(404);
    throw new Error("Please enter all the required fields");
  }

  const commentExists =
    await sql`SELECT id FROM comments where id = ${commentId}`;

  if (commentExists.length === 0) {
    res.status(404);
    throw new Error("Comment not found");
  }

  try {
    const replies =
      await sql`SELECT replies.id, replies.reply, replies.created_at, users.name AS author, users.picture FROM replies JOIN users on replies.user_id = users.id WHERE replies.comment_id = ${commentId}`;
    res.status(200).json(replies);
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

export const deleteReply = asyncHandler(async (req, res) => {
  const { replyId } = req.params;

  if (!req.user.verified) {
    res.status(403);
    throw new Error("User must be verified first");
  }

  if (!replyId) {
    res.status(404);
    throw new Error("Please enter all the required fields");
  }

  const replyExists =
    await sql`SELECT id, user_id, reply FROM replies WHERE id = ${replyId}`;

  if (replyExists.length === 0) {
    res.status(404);
    throw new Error("Reply not found");
  }

  if (replyExists[0].user_id !== req.user.id) {
    res.status(403);
    throw new Error("Forbidden");
  }

  try {
    await sql`DELETE FROM replies WHERE id = ${replyId}`;
    res.status(201).json({ message: "Reply deleted successfully" });
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

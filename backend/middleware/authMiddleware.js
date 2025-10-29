import jwt from "jsonwebtoken";
import asyncHandler from "express-async-handler";
import { sql } from "../config/db.js";

const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user =
        await sql`SELECT id, isadmin,  name, email, verified, picture, provider, otp, otp_expiry FROM users WHERE id=${decoded.id}`;

      req.user = user[0];

      next();
    } catch (error) {
      res.status(401);
      throw new Error(error);
    }
  }
  if (!token) {
    res.status(401);
    throw new Error("Not Authorized");
  }
});

export default protect;

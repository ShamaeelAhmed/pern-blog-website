import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sql } from "../config/db.js";
import sendEmail from "../lib/sendEmail.js";
import { OAuth2Client } from "google-auth-library";
import { hashPassword } from "../lib/userHelpers.js";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// @ POST: /api/users/
// Method: Creates a new user
export const registerUser = asyncHandler(async (req, res) => {
  // This code is for the case where the user manually enters his details, not using OAuth
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please include all the fields");
  }

  const userExists = await sql`SELECT * FROM users WHERE email=${email}`;

  if (userExists.length > 0) {
    res.status(400);
    throw new Error("User already exists");
  }

  // Hashed password
  const hashedPassword = await hashPassword(password);

  const otp = Math.floor(Math.random() * 1e5);

  // 10 Mins otp expiry
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1e3);

  try {
    const newUser = await sql`
    INSERT INTO users (name, email, password, otp, otp_expiry, provider)
    VALUES (${name}, ${email}, ${hashedPassword}, ${otp}, ${otpExpiry}, 'local')
    RETURNING id, name, isadmin, email, provider, picture, otp, otp_expiry, verified
    `;

    const user = newUser[0];

    res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
      verified: user.verified,
      isAdmin: user.isadmin,
      picture: user.picture,
      provider: user.provider,
      token: generateToken(user.id),
    });
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }

  await sendEmail(
    "sohbatali.com",
    email,
    "Verify Your Account - Blog Website",
    `Your OTP is ${otp}. It expires in 10 minutes.`,
    `<p>Your OTP is <h2>${otp}</h2>. It expires in 10 minutes. </p>`
  );
});

// @ GET: /api/users/
// Method: Logs in a user
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.query;
  if (!email || !password) {
    res.status(400);
    throw new Error("Please include all the fields");
  }

  const userExists =
    await sql`SELECT id, name, email, isadmin, picture, provider, password, verified FROM users WHERE email=${email}`;
  const user = userExists?.[0];

  if (user && (await bcrypt.compare(password, user.password))) {
    res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
      verified: user.verified,
      isAdmin: user.isadmin,
      provider: user.provider,
      picture: user.picture,
      token: generateToken(user.id),
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// @ PUT: /api/users/verify
// @Method: Verifies a user
// @ PROTECTED
export const verifyUser = asyncHandler(async (req, res) => {
  const { otp, email } = req.body;

  if (!otp || !email) {
    res.status(400);
    throw new Error("Please include all the fields");
  }

  const existingUser =
    await sql`SELECT id, name, email, picture, verified,  provider, otp, otp_expiry FROM users WHERE email=${email}`;

  if (existingUser.length === 0) {
    res.status(404);
    throw new Error("User not found");
  }

  const user = existingUser[0];

  if (user.verified) {
    res.status(409);
    throw new Error("User already verified");
  }

  if (new Date(Date.now()) > user.otp_expiry) {
    res.status(400);
    throw new Error("OTP expired");
  }

  if (otp === user.otp) {
    await sql`UPDATE users
              SET verified = true, otp = NULL, otp_expiry = NULL
              WHERE email = ${email}`;
  } else {
    res.status(400);
    throw new Error("Invalid OTP");
  }
  const vUser =
    await sql`SELECT id, name, email, verified, isadmin, provider, picture FROM users WHERE email=${email}`;

  const verifiedUser = vUser[0];

  res.status(200).json({
    id: verifiedUser.id,
    name: verifiedUser.name,
    email: verifiedUser.email,
    verified: verifiedUser.verified,
    isAdmin: verifiedUser.isadmin,
    provider: verifiedUser.provider,
    picture: verifiedUser.picture,
    token: generateToken(verifiedUser.id),
  });
});

// @ PUT /api/users/
// Method: updates a user
// @ PROTECTED
export const updateUser = asyncHandler(async (req, res) => {
  const { name, picture, password, previousPassword } = req.body;
  const { email } = req.user;

  const user =
    await sql`SELECT password, provider FROM users WHERE email=${email}`;

  if (!name && !picture && !password) {
    res.status(400);
    throw new Error("Please enter at least one of the fields");
  }

  try {
    if (name) {
      await sql`UPDATE users SET name=${name} WHERE email=${email}`;
    }

    if (password) {
      if (user[0].provider === "google") {
        const newHashedPassword = await hashPassword(password);

        await sql`UPDATE users SET password=${newHashedPassword}, provider=local  WHERE email=${email}`;
      }

      if (user[0].provider === "local" && previousPassword) {
        if (await bcrypt.compare(previousPassword, user[0].password)) {
          const newHashedPassword = await hashPassword(password);
          await sql`UPDATE users SET password=${newHashedPassword} WHERE email=${email}`;
        } else {
          res.status(403);
          throw new Error("Passwords don't match");
        }
      }
    }

    if (picture) {
      await sql`UPDATE users SET picture=${picture} WHERE email=${email}`;
    }

    const updatedUser =
      await sql`SELECT id, name, email, picture, provider, verified, isadmin FROM users WHERE email=${req.user.email}`;

    res.status(200).json({
      id: updatedUser[0].id,
      name: updatedUser[0].name,
      email: updatedUser[0].email,
      verified: updatedUser[0].verified,
      isAdmin: updatedUser[0].isadmin,
      provider: updatedUser[0].provider,
      picture: updatedUser[0].picture,
      token: generateToken(updatedUser[0].id),
    });
  } catch (error) {
    throw new Error(error);
  }
});

// @ PUT /api/users/auth/google
// Method: Logs in or Registers a user using google auth
export const googleAuth = asyncHandler(async (req, res) => {
  try {
    const { token } = req.body;
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    const { email, name, picture } = payload;

    // Creating or finding user
    const userExists =
      await sql`SELECT id, name, email, picture, verified, provider, isadmin FROM users WHERE email=${email}`;

    if (userExists.length === 0) {
      const newUser = await sql`
    INSERT INTO users (name, email, provider, verified, picture)
    VALUES (${name}, ${email}, 'google', true, ${picture})
    RETURNING id, name, email, provider, picture, verified, isadmin
    `;

      const user = newUser?.[0];

      return res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        verified: user.verified,
        isAdmin: user.isadmin,
        picture: user.picture,
        provider: user.provider,
        token: generateToken(user.id),
      });
    }

    if (userExists.length > 0) {
      const user = userExists[0];
      return res.status(200).json({
        id: user.id,
        name: user.name,
        email: user.email,
        verified: user.verified,
        isAdmin: user.isadmin,
        picture: user.picture,
        provider: user.provider,
        token: generateToken(user.id),
      });
    }
  } catch (error) {
    res.status(400);
    throw new Error("Failed google authentication", error);
  }
});

// @ POST /api/users/message
// Method: Sends a message from a user to the author of the website
// @ PROTECTED
export const sendMessageToAuthor = asyncHandler(async (req, res) => {
  const { message, email, name } = req.body;
  if (!message || !email || !name) {
    res.status(400);
    throw new Error("Please enter all the details");
  }

  const userExists = await sql`SELECT * FROM users WHERE email=${email}`;

  if (userExists.length === 0) {
    res.status(404);
    throw new Error("User not found");
  }

  const user = userExists[0];

  if (user.email !== email || user.name !== name) {
    res.status(400);
    throw new Error("Invalid credentials");
  }

  try {
    await sendEmail(
      email,
      "shamaeel.kuboot@gmail.com",
      "Sending a Message",
      message
    );

    res.status(200).json({ message: "Your message was sent!" });
  } catch (error) {
    res.status(400);
    throw new Error(error);
  }
});

// ONLY FOR THE ADMIN
export const deleteUser = asyncHandler(async (req, res) => {
  res.json({ message: "Delete a User" });
});

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "15d",
  });
};

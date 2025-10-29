import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";

import errorHandler from "./middleware/errorMiddleware.js";
import userRoutes from "./routes/userRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import cloudinaryRoutes from "./routes/cloudinaryRoutes.js";

import asyncHandler from "express-async-handler";

import { aj } from "./lib/arcjet.js";
import initDB from "./config/initDB.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
app.use(helmet());

app.use(morgan("dev"));

// Apply arcjet rate-limit to all routes
if (process.env.NODE_ENV == "production") {
  app.use(
    asyncHandler(async (req, res, next) => {
      try {
        const decision = await aj.protect(req, {
          requested: 1, // Specifies that each request consumes 1 token
        });

        if (decision.isDenied()) {
          if (decision.reason.isRateLimit()) {
            res.status(429).json({
              error: "Too many Requests",
            });
          } else if (decision.reason.isBot()) {
            res.status(403).json({
              error: "Bot access denied",
            });
          } else {
            res.status(403).json({
              error: "Forbidden",
            });
          }
          return;
        }

        // Check for spoofed bots
        if (
          decision.results.some(
            (result) => result.reason.isBot() && result.reason.isSpoofed()
          )
        ) {
          res.status(403).json({ error: "Spoofed bot detected" });
        }

        next();
      } catch (error) {
        throw new Error(error);
      }
    })
  );
}

app.get("/", (req, res) => {
  console.log(res.getHeaders());
  res.status(200).send("Welcome to the blogpost API!");
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/signature", cloudinaryRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`App listening on port http://localhost:${PORT}`);
});

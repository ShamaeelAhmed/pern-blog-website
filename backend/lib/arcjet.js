import arcjet, { tokenBucket, shield, detectBot } from "@arcjet/node";

import dotenv from "dotenv";

dotenv.config();

// init arcjet
export const aj = arcjet({
  key: process.env.ARCJET_KEY,
  characteristics: ["ip.src"],
  rules: [
    // Shield protects your app from common attacks e.g. SQL injection, XSS, CSRF attacks
    shield({ mode: "LIVE" }),
    detectBot({
      mode: "LIVE",
      // block all bots except search engines
      allow: [
        "CATEGORY:SEARCH_ENGINE",
        "UA:PostmanRuntime",
        // See the full list at https://arcjet.com/bot-list
      ],
    }),

    // rate limiting

    tokenBucket({
      mode: "LIVE",
      refillRate: 5,
      interval: 50,
      capacity: 10,
    }),
  ],
});

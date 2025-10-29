import { sql } from "./db.js";

const initDB = async () => {
  try {
    // // Users Note: The provider can either be local or google. and the provider_id will be null for local users.
    // await sql`
    // CREATE TABLE users (
    //     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    //     name VARCHAR(255),
    //     email VARCHAR(255) UNIQUE NOT NULL,
    //     password VARCHAR(255),
    //     picture TEXT,
    //     otp VARCHAR(5),
    //     otp_expiry TIMESTAMP,
    //     verified BOOLEAN DEFAULT false,
    //     provider TEXT NOT NULL,
    //     provider_id TEXT,
    //     created_at TIMESTAMP DEFAULT NOW(),
    //     updated_at TIMESTAMP DEFAULT NOW()
    //     );
    // `;

    // // Blogs
    // await sql`
    //   CREATE TABLE IF NOT EXISTS blogs (
    //     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    //     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    //     title VARCHAR(255) NOT NULL,
    //     description TEXT,
    //     body TEXT NOT NULL,
    //     image VARCHAR(255),
    //     created_at TIMESTAMP DEFAULT NOW(),
    //     updated_at TIMESTAMP DEFAULT NOW()
    //   )
    // `;

    // // Comments
    // await sql`
    //   CREATE TABLE IF NOT EXISTS comments (
    //     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    //     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    //     blog_id UUID REFERENCES blogs(id) ON DELETE CASCADE,
    //     comment VARCHAR(255) NOT NULL,
    //     created_at TIMESTAMP DEFAULT NOW(),
    //     updated_at TIMESTAMP DEFAULT NOW()
    //   )
    // `;

    // // Replies
    // await sql`
    //   CREATE TABLE IF NOT EXISTS replies (
    //     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    //     comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
    //     user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    //     reply VARCHAR(255) NOT NULL,
    //     created_at TIMESTAMP DEFAULT NOW(),
    //     updated_at TIMESTAMP DEFAULT NOW()
    //   )
    // `;

    // Likes
    await sql`
    ALTER TABLE blogs
ADD COLUMN verified BOOLEAN NOT NULL DEFAULT FALSE;
    `;

    // // Attachments
    // await sql`
    //   CREATE TABLE IF NOT EXISTS attachments (
    //     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    //     attached_to_type TEXT NOT NULL CHECK (attached_to_type IN ('blog', 'user', 'comment', 'reply')),
    //     attached_to_id UUID NOT NULL,
    //     created_at TIMESTAMP DEFAULT NOW()
    //   )
    // `;

    console.log("✅ Database initialized successfully!");
  } catch (error) {
    console.error("❌ Error initializing DB:", error);
    throw error;
  }
};

export default initDB;

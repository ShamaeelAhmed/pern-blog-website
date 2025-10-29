import { sql } from "../config/db.js";

export const checkBlogExists = async (id) => {
  try {
    const blogExists =
      await sql`SELECT id, user_id, verified FROM blogs where id = ${id}`;

    if (blogExists?.length === 0) {
      return { status: 404, response: "Blog Doesn't exist" };
    }
    return { status: 200, response: blogExists[0] };
  } catch (error) {
    return { status: 500, response: error };
  }
};

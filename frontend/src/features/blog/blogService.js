import axios from "axios";
import { getStoredUser } from "../../utils/userUtils";

// Retrieve blogs (first 10 limited)
const API_URL = "http://localhost:3000/api/blogs";

const retrieveBlogs = async (limit) => {
  const response = await axios.get(`${API_URL}/${limit}`);
  return response.data;
};

const retrieveLatestBlogs = async () => {
  const response = await axios.get(`${API_URL}/latest`);
  console.log("The latest blogs are1", response.data);
  return response.data;
};

const retrieveBlog = async (id) => {
  const response = await axios.get(`${API_URL}/blog/${id}`);
  return response.data;
};

const createBlog = async (blogData) => {
  const user = getStoredUser();
  const response = await axios.post(API_URL, blogData, {
    headers: {
      Authorization: `Bearer ${user?.token}`,
    },
  });
};

const blogService = {
  retrieveBlogs,
  retrieveBlog,
  createBlog,
  retrieveLatestBlogs,
};

export default blogService;

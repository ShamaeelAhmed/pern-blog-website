import "../styles/admin.css";
import { useEffect, useState } from "react";
import { img1 } from "../assets/images";
import { closeIcon } from "../assets/icons";

import axios from "axios";
import { getStoredUser } from "../utils/userUtils";
import { Loader, PendingBlogCard } from "../components";
import { toast } from "react-toastify";
import { blogBodyProviders } from "../constants/enums";

const Admin = () => {
  const API_URL = "http://localhost:3000/api/blogs";
  const [limit, setLimit] = useState(blogBodyProviders.LIMIT);
  const user = getStoredUser();
  const [blogs, setBlogs] = useState([]);
  // const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (blogs.length >= limit) {
      retrievePendingBlogs();
    }
  }, []);

  useEffect(() => {
    retrievePendingBlogs();
    console.log("Changed the limit in pending");
  }, [limit]);

  useEffect(() => {
    console.log("the admin blogs are", blogs);
  }, [blogs]);

  const retrievePendingBlogs = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_URL}/pending/${limit}`, {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });

      const data = response?.data;

      setBlogs(data);
    } catch (error) {
      toast(error.message);
    }

    setIsLoading(false);
  };

  return (
    <>
      <section className="container">
        <h1 className="adminHeading">This is the Admin Page</h1>
      </section>

      <section className="container">
        <section className="container allBlogsContainer">
          <h2>Submitted Blogs</h2>
          <div className="blogsContainer">
            {isLoading ? (
              <Loader full="page" />
            ) : (
              <>
                {blogs.length > 0 ? (
                  blogs.map((blog) => {
                    return (
                      <PendingBlogCard
                        key={blog.id}
                        id={blog.id}
                        title={blog.title}
                        description={blog.description}
                        image={blog.image}
                        callBack={retrievePendingBlogs}
                        API_URL={API_URL}
                      />
                    );
                  })
                ) : (
                  <p>Nothing here</p>
                )}
              </>
            )}
          </div>
          {blogs?.length === limit && (
            <button
              className="viewMore lightHover"
              onClick={() => setLimit((prev) => prev + blogBodyProviders.LIMIT)}
            >
              View More &gt;&gt;
            </button>
          )}
        </section>
      </section>
    </>
  );
};

export default Admin;

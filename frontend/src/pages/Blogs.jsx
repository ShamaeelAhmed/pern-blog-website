import "../styles/blogs.css";
import { BlogCard } from "../components";
import { useEffect, useState } from "react";
import { blogReset, retrieveBlogs } from "../features/blog/blogSlice";
import { useDispatch, useSelector } from "react-redux";
import { heroImg, img1, img2, img3 } from "../assets/images";
import { Loader, LatestBlogs } from "../components";
import { arrowIcon } from "../assets/icons";
import AOS from "aos";
import "aos/dist/aos.css";
import { blogBodyProviders } from "../constants/enums";

const Blogs = () => {
  const dispatch = useDispatch();
  const [limit, setLimit] = useState(blogBodyProviders.LIMIT);
  const { blogs, isLoading, isError, message } = useSelector(
    (state) => state.blog
  );

  const lengthLimit = limit;

  useEffect(() => {
    dispatch(retrieveBlogs(limit));

    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in",
      offset: 120,
    });
  }, []);

  useEffect(() => {
    if (blogs.length >= limit) {
      dispatch(retrieveBlogs(limit));
    }
  }, [limit]);

  useEffect(() => {
    if (isError) {
      toast(message);
    }
    dispatch(blogReset());
  }, [isError, message]);

  return (
    <>
      {/* Latest Blogs */}
      {isLoading ? <Loader /> : <LatestBlogs />}

      {/* Blogs (10 Blogs Only) */}
      <section className="container  blogs" data-aos="fade-down">
        <h2 className="b2">Blogs</h2>
        <div className="blogsContainer container">
          {isLoading ? (
            <Loader full={"page"} />
          ) : blogs?.length > 0 ? (
            blogs?.map((blog, index) => {
              return <BlogCard data={blog} key={index} />;
            })
          ) : (
            <p>No Blogs Yet</p>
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
    </>
  );
};

export default Blogs;

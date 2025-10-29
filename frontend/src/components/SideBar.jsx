import { img1 } from "../assets/images";
import { useSelector, useDispatch } from "react-redux";
import BlogCard from "./BlogCard";
import { useEffect } from "react";
import { retrieveLatestBlogs } from "../features/blog/blogSlice";

const SideBar = () => {
  const { latestBlogs } = useSelector((state) => state.blog);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!latestBlogs) {
      dispatch(retrieveLatestBlogs());
    }
  }, []);

  return (
    <article className="sideBar">
      <h2>Latest Blogs</h2>
      <div>
        {latestBlogs &&
          latestBlogs.map((blog, index) => {
            return <BlogCard data={blog} key={index} />;
          })}
      </div>
    </article>
  );
};

export default SideBar;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { arrowIcon } from "../assets/icons";
import { img1 } from "../assets/images";
import { useSelector, useDispatch } from "react-redux";
import { retrieveLatestBlogs, blogReset } from "../features/blog/blogSlice";
import Loader from "./Loader";
import { toast } from "react-toastify";

const LatestBlogs = () => {
  const [swiperCount, setSwiperCount] = useState(0);
  const { isLoading, isError, latestBlogs, message, isSuccess } = useSelector(
    (state) => state.blog
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(retrieveLatestBlogs());
  }, [dispatch]);

  useEffect(() => {
    if (isError) {
      toast.error(message);
    }
    dispatch(blogReset());
  }, [isError, message, isSuccess, dispatch]);

  const handleNext = () => {
    if (!latestBlogs || latestBlogs.length === 0) return;

    setSwiperCount((prev) => (prev === latestBlogs.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    if (!latestBlogs || latestBlogs.length === 0) return;

    setSwiperCount((prev) => (prev === 0 ? latestBlogs.length - 1 : prev - 1));
  };

  return (
    <section className="fullContainer latestBlogsContainer blogLatest">
      <h1>Latest Blogs</h1>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="latestContainer">
          {latestBlogs?.length > 0 && (
            <>
              <img
                src={arrowIcon}
                alt="Arrow Icon"
                className="arrowIcon left"
                onClick={handlePrev}
              />
              <img
                src={arrowIcon}
                alt="Arrow Icon"
                className="arrowIcon right"
                onClick={handleNext}
              />

              <Link
                to={`/blogs/${latestBlogs[swiperCount].id}`}
                className="lightHover"
              >
                <img
                  src={
                    latestBlogs[swiperCount]?.image
                      ? latestBlogs[swiperCount].image
                      : img1
                  }
                  alt={latestBlogs[swiperCount].title}
                  className="blogCover"
                />

                <div className="content">
                  <h2>{latestBlogs[swiperCount].title}</h2>
                  <h3>{latestBlogs[swiperCount].description}</h3>
                </div>
              </Link>
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default LatestBlogs;

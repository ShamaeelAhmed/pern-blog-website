import "../styles/blogs.css";
import { useParams } from "react-router-dom";
import { img1 } from "../assets/images";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { blogReset, retrieveBlog } from "../features/blog/blogSlice";
import { Loader, BlogActions, Comments } from "../components";
import { blogBodyProviders } from "../constants/enums";
import { SideBar } from "../components";

const BlogPage = () => {
  const { blogId } = useParams();
  const dispatch = useDispatch();
  const { currentBlog, isLoading, isError, message } = useSelector(
    (state) => state.blog
  );
  const [body, setBody] = useState([]);

  const API_URL = "http://localhost:3000/api/blogs";

  useEffect(() => {
    dispatch(retrieveBlog(blogId));
  }, [dispatch, blogId]);

  useEffect(() => {
    if (currentBlog) {
      const body = currentBlog?.body?.split(blogBodyProviders.STR_JOIN_SYMBOL);
      console.log("it is", body);
      setBody(body);
    }
  }, [currentBlog]);

  useEffect(() => {
    if (isError) {
      toast(message);
    }
    dispatch(blogReset());
  }, [isError, message]);
  return (
    <>
      {isLoading ? (
        <Loader full="page" />
      ) : (
        <div className="container blogPageContainer">
          <section className="blogContainer">
            <div className="mainBlog">
              <h1>{currentBlog?.title}</h1>
              <h3>{currentBlog?.description}</h3>
              <p className="author">By {currentBlog?.author}</p>
              {body?.map((section, index) => {
                const splited_section = section.split(
                  blogBodyProviders.SECTION_SPLIT
                );
                if (
                  splited_section[0].includes(blogBodyProviders.SECTION_SYMBOL)
                ) {
                  return (
                    <section>
                      <p className="sectionText">{splited_section[1]}</p>
                    </section>
                  );
                }
                if (
                  splited_section[0].includes(blogBodyProviders.IMAGE_SYMBOL)
                ) {
                  const image_url = splited_section[1].replace(/["\\]+$/, "");

                  return (
                    <section>
                      <img
                        src={image_url}
                        alt="Section Image"
                        className="sectionImage"
                      />
                    </section>
                  );
                }
              })}

              <BlogActions blogId={blogId} API_URL={API_URL} />
            </div>

            <Comments blogId={blogId} API_URL={API_URL} />
          </section>

          <SideBar />
        </div>
      )}
    </>
  );
};

export default BlogPage;

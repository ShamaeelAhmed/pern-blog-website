import AddComment from "./AddComment";
import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "./Loader";
import Comment from "./Comment";
import { getStoredUser } from "../utils/userUtils";
import { toast } from "react-toastify";
import { useAuthStatus } from "../hooks/useAuthStatus";
import { blogBodyProviders } from "../constants/enums";

const Comments = ({ blogId, API_URL }) => {
  const user = getStoredUser();
  const [limit, setLimit] = useState(blogBodyProviders.LIMIT);
  const [comments, setComments] = useState("loading");
  const { loggedIn, checkingStatus } = useAuthStatus();

  useEffect(() => {
    retrieveComments();
  }, []);

  useEffect(() => {
    if (comments.length >= limit) {
      retrieveComments();
    }
  }, [limit]);

  useEffect(() => {
    console.log("The comments are rn", comments);
  }, [comments]);

  const retrieveComments = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/comments/${blogId}/${limit}`
      );
      setComments(response.data);
      console.log(response.status);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const postComment = async (input) => {
    if (!loggedIn) return toast.error("You must be logged in first");
    try {
      const response = await axios.post(
        `${API_URL}/comments/${blogId}`,
        {
          comment: input,
        },
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        }
      );

      console.log("The response of the post comment is", response.status);
    } catch (error) {
      toast.error(error);
    }
  };
  return (
    <div className="comments">
      <AddComment
        API_URL={API_URL}
        blogId={blogId}
        callBack={retrieveComments}
        action={postComment}
      />

      <h3>Comments</h3>

      {comments === "loading" ? (
        <Loader />
      ) : (
        <>
          {comments.length > 0 &&
            comments?.map((comment, index) => (
              <Comment
                key={index}
                id={comment.id}
                name={comment.author}
                comment={comment.comment}
                callBack={retrieveComments}
                API_URL={API_URL}
                blogId={blogId}
              />
            ))}
          {comments?.length === limit && (
            <button
              className="viewMore lightHover"
              onClick={() => setLimit((prev) => prev + blogBodyProviders.LIMIT)}
            >
              View More &gt;&gt;
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Comments;

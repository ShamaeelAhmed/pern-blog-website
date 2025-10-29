import { useState } from "react";
import { shareIcon } from "../assets/icons";
import axios from "axios";
import AddComment from "./AddComment";
import { getStoredUser } from "../utils/userUtils";
import { useEffect } from "react";
import Reply from "./Reply";

const Comment = ({ name, comment, id, API_URL, blogId }) => {
  const user = getStoredUser();
  const [replyState, setReplyState] = useState({
    viewReply: false,
    replies: null,
    reply: false,
  });

  useEffect(() => {
    retireveReplies();
  }, []);

  const retireveReplies = async () => {
    const response = await axios.get(`${API_URL}/replies/${id}`);
    setReplyState((prev) => ({ ...prev, replies: response.data }));
  };
  const postReply = async (input) => {
    const response = await axios.post(
      `${API_URL}/replies/${id}`,
      { reply: input },
      {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      }
    );

    setReplyState((prev) => ({ ...prev, reply: false }));
  };
  return (
    <div className="comment">
      <img src={"nothing"} alt="Profile Img" loading="lazy" />
      <div>
        <span className="userName pointer">{name}</span>
        <span className="commentText">{comment}</span>
        <button className="replyContainer">
          <span
            onClick={() =>
              setReplyState((prev) => ({ ...prev, reply: !replyState.reply }))
            }
          >
            {replyState.reply ? "Cancel" : "Reply"}
          </span>

          <img src={shareIcon} alt="replyIcon" />
        </button>
        {replyState.reply && (
          <AddComment
            API_URL={API_URL}
            blogId={blogId}
            callBack={retireveReplies}
            action={postReply}
          />
        )}

        <button
          className="viewReplies"
          onClick={() =>
            setReplyState((prev) => ({
              ...prev,
              viewReply: !replyState.viewReply,
            }))
          }
        >
          {replyState?.replies?.length > 0 &&
            `${replyState.viewReply ? "Hide" : "View"} ${
              replyState.replies.length
            } replies`}

          {replyState?.viewReply &&
            replyState?.replies?.map((reply, index) => (
              <Reply
                key={index}
                name={reply.author}
                reply={reply.reply}
                picture={reply.picture}
              />
            ))}
        </button>
      </div>
    </div>
  );
};

export default Comment;

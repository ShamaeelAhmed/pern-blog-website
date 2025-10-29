import { useEffect, useState } from "react";
import { likeIcon, shareIcon, likeIconFill } from "../assets/icons";
import axios from "axios";
import Loader from "./Loader";
import { getStoredUser } from "../utils/userUtils";
import { toast } from "react-toastify";
import { useAuthStatus } from "../hooks/useAuthStatus";
import useDebounce from "../hooks/useDebounce";
import { copyText } from "../utils/blogUtils";

const BlogActions = ({ blogId, API_URL }) => {
  const [likes, setLikes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const { loggedIn, checkingStatus } = useAuthStatus();
  const [debouncedLikes] = useDebounce(likes, 1000);
  const user = getStoredUser();

  useEffect(() => {
    fetchLikes();
  }, []);

  useEffect(() => {
    const toggleLike = async () => {
      try {
        const response = await axios.post(
          `${API_URL}/likes/${blogId}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          }
        );
      } catch (error) {
        toast.error("There was an error");
      }

      fetchLikes();
    };
    if (isToggling) {
      setIsToggling(false);
      toggleLike();
    }
  }, [debouncedLikes, isToggling]);

  const userLiked = () => {
    return likes.some((like) => like.user_id === user.id);
  };

  const onClick = () => {
    if (!loggedIn) return toast("You must be logged in first");

    userLiked()
      ? setLikes((prev) => prev.filter((like) => like.user_id !== user.id))
      : setLikes((prev) => [...prev, { user_id: user.id }]);
    setIsToggling(true);
  };

  const fetchLikes = async () => {
    const response = await axios.get(`${API_URL}/likes/${blogId}`);

    setLikes(response.data);
  };

  const copyUrl = async () => {
    const share = await copyText(window.location.href);
    if (share) {
      toast.success("Url Copied successfully!");
    } else {
      toast.error("Please try again...");
    }
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="actions">
          <div onClick={onClick}>
            {loggedIn ? (
              <img
                src={userLiked() ? likeIconFill : likeIcon}
                alt="Like"
                loading="lazy"
              />
            ) : (
              <img src={likeIcon} alt="Like" loading="lazy" />
            )}

            <span>{likes.length}</span>
          </div>
          <img src={shareIcon} alt="Share" loading="lazy" onClick={copyUrl} />
        </div>
      )}
    </>
  );
};

export default BlogActions;

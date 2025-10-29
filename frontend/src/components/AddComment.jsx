import { useRef, useState } from "react";
import Loader from "./Loader";
import { getStoredUser } from "../utils/userUtils";

const AddComment = ({ callBack, action }) => {
  const user = getStoredUser();
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (inputRef.current.value.trim() === "") {
      return;
    }

    setLoading(true);
    await action(inputRef.current.value);
    inputRef.current.value = "";
    setLoading(false);
    callBack();
  };

  return (
    <form className="addComment" onSubmit={handleOnSubmit}>
      <div>
        <img src={user?.picture} alt="Profile Img" loading="lazy" />
        <input
          ref={inputRef}
          className="commentMain"
          type="text"
          placeholder="Write your thought..."
        />
      </div>
      <button className="addCommentButton lightHover" type="submit">
        {loading ? <Loader /> : "Add"}
      </button>
    </form>
  );
};

export default AddComment;

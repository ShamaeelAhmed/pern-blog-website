import { Link } from "react-router-dom";
import { img1 } from "../assets/images";
import { closeIcon } from "../assets/icons";
import Loader from "./Loader";
import { useState } from "react";
import { toast } from "react-toastify";
import { getStoredUser } from "../utils/userUtils";
import axios from "axios";

const PendingBlogCard = ({
  id,
  title,
  description,
  image,
  callBack,
  API_URL,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const user = getStoredUser();

  const onDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axios.delete(
        `${API_URL}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        }
      );

      const data = response?.data;
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    }

    setIsLoading(false);
    callBack();
  };

  const onClick = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    try {
      const response = await axios.post(
        `${API_URL}/verify/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        }
      );
      const data = response?.data;
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    }

    setIsLoading(false);

    callBack();
  };
  return (
    <div className="blogCardWrapper">
      <div className="blogCard lightHover lightShadow">
        <img
          src={closeIcon}
          alt=""
          className="cardCloseIcon lightHover"
          onClick={onDelete}
        />
        <Link to={`/blogs/${id}`} className="blogLink ">
          <img
            src={image ? image : img1}
            alt=""
            loading="lazy"
            className="lightHover"
          />
          <div className="cardContent truncate">
            <h4>{title}</h4>
            <p className="truncate">{description}</p>
          </div>
        </Link>
        <button className="button" onClick={onClick}>
          {isLoading ? <Loader /> : "Approve"}
        </button>
      </div>
    </div>
  );
};

export default PendingBlogCard;

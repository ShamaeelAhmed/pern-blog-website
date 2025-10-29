import { img1 } from "../assets/images";
import { Link } from "react-router-dom";

const BlogCard = ({ data }) => {
  return (
    <Link to={`/blogs/${data.id}`}>
      <div className="blogCard lightHover lightShadow">
        <img src={data.image ? data.image : img1} alt="" loading="lazy" />
        <div className="cardContent truncate">
          <h4>{data.title}</h4>
          <p className="truncate">{data?.description}</p>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;

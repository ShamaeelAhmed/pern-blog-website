import { Link } from "react-router-dom";
const NotFound = () => {
  return (
    <div className="notFoundContainer">
      <h1>Not Found</h1>
      <p>The page you are looking for doesn't exist</p>
      <Link to="/">
        <button className="button">Go Back To Home</button>
      </Link>
    </div>
  );
};

export default NotFound;

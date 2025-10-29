import "../styles/profile.css";
import { profileIconDark } from "../assets/icons";
import { editIcon } from "../assets/icons";
import { getStoredUser } from "../utils/userUtils";
import { useEffect, useState } from "react";
import axios from "axios";
import { Loader } from "../components";
import { useSelector } from "react-redux";
import { BlogCard, EditProfile } from "../components";
import { blogBodyProviders } from "../constants/enums";

const ProfilePage = () => {
  const storedUser = getStoredUser();
  const [userBlogs, setUserBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [limit, setLimit] = useState(blogBodyProviders.LIMIT);

  const [editProfile, setEditProfile] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const API_URL = "http://localhost:3000/api/blogs/user";

  useEffect(() => {
    fetchProfileBlogs();
  }, []);

  useEffect(() => {
    if (userBlogs.length >= limit) {
      fetchProfileBlogs();
    }
  }, [limit]);

  const fetchProfileBlogs = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/${storedUser?.id ?? user?.id}`
      );

      if (response.status != 200) {
        toast.error("An error occurred");
        setUserBlogs("Error");
      }
      setUserBlogs(response.data);
    } catch (error) {
      toast.error("An error occurred");
    }

    setLoading(false);
  };

  return (
    <>
      <section className="container profilePg">
        <div className="profileContainer">
          {editProfile && (
            <EditProfile setEditProfile={setEditProfile} API_URL={API_URL} />
          )}
          <img
            src={storedUser?.picture ?? profileIconDark}
            alt="Can't load image"
            className="profileImage"
          />
          <div>
            <div className="profileData">
              <h1>{storedUser?.name}</h1>

              <img
                src={editIcon}
                alt=""
                className="lightHover"
                onClick={() => setEditProfile(true)}
              />
            </div>
            <p>{storedUser?.email}</p>
          </div>
        </div>

        <section className="container allBlogsContainer">
          <h2>Your Blogs</h2>
          {loading ? (
            <Loader />
          ) : (
            <>
              <div className="blogsContainer">
                {userBlogs.length > 0 ? (
                  userBlogs.map((blog) => (
                    <BlogCard data={blog} key={blog.id} />
                  ))
                ) : (
                  <p> You don't have any blogs yet </p>
                )}
              </div>

              {userBlogs?.length === limit && (
                <button
                  className="viewMore lightHover"
                  onClick={() =>
                    setLimit((prev) => prev + blogBodyProviders.LIMIT)
                  }
                >
                  View More &gt;&gt;
                </button>
              )}
            </>
          )}
        </section>
      </section>
    </>
  );
};

export default ProfilePage;

import {
  profileIcon,
  hamburgerMenuIcon,
  closeIcon,
  logoutIcon,
} from "../assets/icons";
import { useAuthStatus } from "../hooks/useAuthStatus";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { userLogout } from "../features/auth/authSlice";
import { Link } from "react-router-dom";
import { getStoredUser } from "../utils/userUtils";
import { useState } from "react";

const Header = () => {
  const { loggedIn, checkingStatus } = useAuthStatus();
  const [showMenu, setShowMenu] = useState(false);

  const user = getStoredUser();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onClick = () => {
    if (loggedIn) {
      navigate("/profile/me");
    } else {
      navigate("/register");
    }
  };

  const logout = () => {
    dispatch(userLogout());
    navigate("/");
    window.location.reload();
  };

  return (
    <header className="fullContainer shadow">
      <div>
        <Link to="/">LOGO</Link>
      </div>
      <div className="menuLinksContainer">
        <ul className={`menuLinks ${showMenu && "menuShow"}`}>
          <img
            src={closeIcon}
            onClick={() => setShowMenu(false)}
            alt="Close Icon"
            className="headerCloseIcon lightHover"
          />
          <li
            className="menuClicked"
            onClick={() => {
              setShowMenu(false);
            }}
          >
            <Link to="/">Home</Link>
          </li>
          <li
            onClick={() => {
              setShowMenu(false);
            }}
          >
            <Link to="/blogs">Blogs</Link>
          </li>
          {loggedIn && (
            <li
              onClick={() => {
                setShowMenu(false);
              }}
            >
              <Link to="blogs/write">Write</Link>
            </li>
          )}

          <li
            onClick={() => {
              setShowMenu(false);
            }}
          >
            <Link to="/about">About</Link>
          </li>
          <li
            onClick={() => {
              setShowMenu(false);
            }}
          >
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
        <img
          src={loggedIn ? user?.picture : profileIcon}
          alt="Profile Image"
          className="headerIcon"
          onClick={onClick}
        />
        {loggedIn && <img src={logoutIcon} onClick={logout} />}
        <img
          src={hamburgerMenuIcon}
          alt="hamburger menu"
          className="hamburgerMenuIcon lightHover"
          onClick={() => {
            setShowMenu(true);
          }}
        />
      </div>
    </header>
  );
};

export default Header;

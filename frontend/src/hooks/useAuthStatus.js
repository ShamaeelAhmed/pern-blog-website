import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getStoredUser } from "../utils/userUtils";

export const useAuthStatus = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const storedUser = getStoredUser();

  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user || storedUser) {
      setLoggedIn(true);
      if (user?.isAdmin || storedUser?.isAdmin) {
        setIsAdmin(true);
      }
    } else {
      setLoggedIn(false);
      setIsAdmin(false);
    }

    setCheckingStatus(false);
  }, [user]);

  return { loggedIn, checkingStatus, isAdmin };
};

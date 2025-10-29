import axios from "axios";
import { getStoredUser } from "../../utils/userUtils";
import { getSignature, uploadToCloudinary } from "../../utils/imageUtils";

const API_URL = "http://localhost:3000/api/users";

// Register user
const register = async (userData) => {
  const response = await axios.post(`${API_URL}`, userData);

  if (response.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }

  return response.data;
};

// Login a user
const login = async (userData) => {
  const response = await axios.get(API_URL, {
    params: {
      email: userData?.email,
      password: userData?.password,
    },
  });

  console.log(response.data);

  if (response.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }
  return response.data;
};

// Verify a user
const verify = async (userData) => {
  const user = getStoredUser();
  const response = await axios.put(`${API_URL}/verify`, userData, {
    headers: {
      Authorization: `Bearer ${user.token}`,
    },
  });

  if (response?.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }

  return response.data;
};

// Sign in a user
const googleSignIn = async (res) => {
  const response = await axios.post(`${API_URL}/auth/google`, {
    token: res.credential,
  });
  if (response?.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }
  return response.data;
};

// Update a user
const update = async (data) => {
  let picture_url;
  const user = getStoredUser();
  console.log("Inside of the update of the authService.js rn", data);
  if (data.picture) {
    const { timestamp, signature, cloudName, apiKey } = await getSignature(
      user.token
    );

    picture_url = await uploadToCloudinary(
      data.picture,
      apiKey,
      timestamp,
      signature,
      "secure_uploads",
      cloudName
    );
  }

  const response = await axios.put(
    `${API_URL}`,
    {
      name: data.name,
      picture: picture_url,
      previousPassword: data.previousPassword,
      password: data.password,
    },
    {
      headers: {
        Authorization: `Bearer ${user?.token}`,
      },
    }
  );

  if (response?.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }

  return response.data;
};

// Logout user
const logout = () => localStorage.removeItem("user");

const authService = {
  register,
  login,
  verify,
  googleSignIn,
  logout,
  update,
};
export default authService;

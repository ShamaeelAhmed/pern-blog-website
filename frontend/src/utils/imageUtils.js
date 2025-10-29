import axios from "axios";

export const getSignature = async (token) => {
  const res = await axios.get("http://localhost:3000/api/signature", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const uploadToCloudinary = async (
  file,
  apiKey,
  timestamp,
  signature,
  folder,
  cloudName
) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("timestamp", timestamp);
  formData.append("signature", signature);
  formData.append("folder", folder);
  formData.append("use_filename", "true");
  formData.append("unique_filename", "false");
  formData.append("overwrite", "false");

  try {
    const res = await axios.post(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      formData
    );

    const resData = res.data;
    return resData.secure_url;
  } catch (error) {
    // If file already exists then cloudinary returns a 409 conflict
    if (error.response?.status === 409) {
      const fileName = file.name.split(".")[0];
      return `https://res.cloudinary.com/${cloudName}/image/upload/${folder}/${fileName}`;
    }
    throw error;
  }
};

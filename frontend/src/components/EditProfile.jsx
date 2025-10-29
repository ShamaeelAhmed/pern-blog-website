import { useRef, useState } from "react";
import InputField from "./InputField";
import { getStoredUser } from "../utils/userUtils";
import { useForm } from "react-hook-form";
import { closeIconBlack } from "../assets/icons";
import { UserProviders } from "../constants/enums";
import { useDispatch, useSelector } from "react-redux";
import { userUpdate } from "../features/auth/authSlice";
import Loader from "./Loader";

const EditProfile = ({ setEditProfile, API_URL }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const storedUser = getStoredUser();
  const uploadRef = useRef();

  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.auth);

  const onSubmit = async (data) => {
    dispatch(
      userUpdate({
        ...data,
        picture: uploadRef?.current?.files?.[0],
      })
    );
  };

  return (
    <form className="profileEditContainer" onSubmit={handleSubmit(onSubmit)}>
      <img
        src={closeIconBlack}
        alt=""
        className="closeIcon lightHover"
        onClick={() => setEditProfile(false)}
      />
      <h3>Edit Profile</h3>
      <input
        ref={uploadRef}
        type="file"
        accept="image/*"
        className="input imageInput"
        placeholder="Edit Image"
      />

      <InputField label="Name">
        <input
          {...register("name")}
          className="input"
          placeholder={storedUser?.name}
        />
      </InputField>

      {storedUser?.provider === UserProviders.LOCAL && (
        <InputField
          label="Current Password"
          error={errors.prevPassword?.message}
        >
          <input {...register("prevPassword")} className="input" />
        </InputField>
      )}

      <InputField label="New Password" error={errors.password?.message}>
        <input {...register("password")} className="input" />
      </InputField>

      <div
        onClick={() => uploadRef.current.click()}
        className="imgButton lightHover"
      >
        Change image
      </div>

      <button className="button" type="submit">
        {isLoading ? <Loader /> : "Change"}
      </button>
    </form>
  );
};

export default EditProfile;

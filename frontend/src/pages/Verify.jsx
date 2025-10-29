import "../styles/verify.css";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { reset, userVerify } from "../features/auth/authSlice";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Loader } from "../components";
import { getStoredUser } from "../utils/userUtils";

const Verify = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [otpTries, setOtpTries] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, isError, message, isSuccess } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isError) {
      toast(message);
    }
    if (isSuccess) {
      setOtpTries(0);
      navigate("/");
    }
    dispatch(reset());
  }, [isError, message, isSuccess]);

  const onSubmit = (data) => {
    if (otpTries >= 5) {
      toast.error("You have reached your limit for otp tries");
      return;
    }
    const user = getStoredUser();
    dispatch(
      userVerify({
        otp: data.otp,
        email: user.email,
      })
    );
    setOtpTries((prev) => prev + 1);
  };

  return (
    <form className="otpContainer" onSubmit={handleSubmit(onSubmit)}>
      <div className="otpUpper">
        <h1>Enter the Code</h1>
        <p>
          A 5 digit code was send to username@gmail.com Check the inbox or spam
          folder
        </p>
      </div>
      <div className="otpInputContainer">
        <input
          {...register("otp", {
            required: "OTP is required",
            minLength: {
              value: 5,
              message: "OTP should be exactly 5 digits long",
            },
            maxLength: {
              value: 5,
              message: "OTP should be exactly 5 digits long",
            },
          })}
          type="number"
          className="otpInput"
          placeholder="Enter Code"
        />
      </div>
      {errors.otp?.message && (
        <span className="errorMsg">{errors.otp?.message}</span>
      )}

      <button className="button" type="submit">
        {isLoading ? <Loader /> : "Verify"}
      </button>
      <button className="resendButton lightHover">Resend</button>
    </form>
  );
};

export default Verify;

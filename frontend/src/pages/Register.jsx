import "../styles/login.css";
import { useEffect } from "react";
import { googleIcon, profileIconDark } from "../assets/icons";
import { InputField } from "../components";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userRegister, reset, googleSignIn } from "../features/auth/authSlice";
import { Loader } from "../components";

const Register = () => {
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isSuccess, isError, message, isLoading, user } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      callback: handleCredentialResponse,
    });

    google.accounts.id.renderButton(document.getElementById("googleButton"), {
      theme: "outline",
      size: "large",
    });
  }, []);

  useEffect(() => {
    if (isError) {
      toast(message);
    }
    if (isSuccess) {
      user.verified ? navigate("/") : navigate("/verify");
    }
    dispatch(reset());
  }, [isError, isSuccess, message]);

  const handleCredentialResponse = async (response) => {
    dispatch(googleSignIn(response));
  };

  const onSubmit = (data) => {
    dispatch(
      userRegister({
        name: data.name,
        email: data.email,
        password: data.password,
      })
    );
  };

  return (
    <section className="container">
      <form className="loginContainer" onSubmit={handleSubmit(onSubmit)}>
        <div className="loginUpperContainer">
          <img
            src={profileIconDark}
            alt="Profile Image"
            className="loginProfile"
          />
          <h1>Register</h1>
        </div>

        <div className="loginDownContainer">
          <InputField error={errors.name?.message} label="Name">
            <input
              {...register("name", { required: "Name is required" })}
              type="text"
              className="input"
              name="name"
              placeholder="Enter your Name"
            />
          </InputField>

          <InputField error={errors.email?.message} label="Email">
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              className="input"
              name="email"
              placeholder="Enter your email"
            />
          </InputField>

          <InputField error={errors.password?.message} label="Password">
            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters long",
                },
                maxLength: {
                  value: 20,
                  message: "Password cannot exceed 20 characters",
                },
              })}
              type="password"
              className="input"
              name="password"
              placeholder="Enter a password"
            />
          </InputField>

          <InputField
            error={errors.confirmPassword?.message}
            label="Confirm Password"
          >
            <input
              {...register("confirmPassword", {
                required: "Confirmation password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters long",
                },
                maxLength: {
                  value: 20,
                  message: "Password cannot exceed 20 characters",
                },
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              type="password"
              className="input"
              name="confirmPassword"
              placeholder="Confirm password"
            />
          </InputField>

          <button type="submit" className="button">
            {isLoading ? <Loader elem="button" /> : "Register"}
          </button>
        </div>

        <span>OR</span>
        {/* <button type="button" className="button stroked">
          <img src={googleIcon} alt="" /> Continue With Google
        </button> */}
        <div id="googleButton"></div>
      </form>
    </section>
  );
};

export default Register;

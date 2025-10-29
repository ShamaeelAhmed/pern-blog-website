import "../styles/login.css";
import { useEffect } from "react";
import { profileIconDark } from "../assets/icons";
import { InputField } from "../components";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userLogin, reset, googleSignIn } from "../features/auth/authSlice";
import { Loader } from "../components";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isSuccess, isError, message, isLoading } = useSelector(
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
      navigate("/");
    }
    dispatch(reset());
  }, [isError, isSuccess, message]);

  const handleCredentialResponse = async (response) => {
    dispatch(googleSignIn(response));
  };

  const onSubmit = (data) => {
    dispatch(
      userLogin({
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
          <h1>Login</h1>
        </div>

        <div className="loginDownContainer">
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

          <button type="submit" className="button">
            {isLoading ? <Loader elem="button" /> : "Login"}
          </button>
        </div>

        <span>OR</span>
        {/* <button
          id="googleButton"
          type="button"
          className="button stroked"
          onClick={onClick}
        >
          <img src={googleIcon} alt="" /> Continue With Google
        </button> */}
        <div id="googleButton"></div>
      </form>
    </section>
  );
};

export default Login;

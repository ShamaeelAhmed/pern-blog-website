import "../styles/contact.css";
import { useForm } from "react-hook-form";
import { getStoredUser } from "../utils/userUtils";
import { InputField } from "../components";
import { useState } from "react";
import { Loader } from "../components";
import { useAuthStatus } from "../hooks/useAuthStatus";
import { toast } from "react-toastify";
import axios from "axios";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const { loggedIn, checkingStatus } = useAuthStatus();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const user = getStoredUser();

  const onSubmit = async (data) => {
    if (!loggedIn) return toast.error("You must be logged in first");
    if (data.message.trim().length <= 5)
      return toast.error(
        "The message must be at least 5 characters long (whitespace excluded)"
      );
    setLoading(true);
    try {
      const response = await axios.post(
        `http://localhost:3000/api/users/message`,
        data,
        {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        }
      );
      toast(response.data.message);
    } catch (error) {
      toast(error);
    }

    setLoading(false);
  };

  return (
    <form
      className="contactContainer container"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h2>Send me a Message</h2>
      <div className="sendMessageContainer">
        <InputField error={errors.name?.message} label="Name">
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            className="input"
            name="name"
            value={user?.name}
          />
        </InputField>

        <InputField error={errors.email?.message} label="Email">
          <input
            {...register("email", { required: "Email is required" })}
            type="email"
            className="input"
            name="email"
            value={user?.email}
          />
        </InputField>

        <InputField error={errors.message?.message} label="Message">
          <textarea
            {...register("message", {
              required: "Message is required",
              minLength: {
                value: 10,
                message: "Message must be at least 10 characters long",
              },
            })}
            type="text"
            className="input"
            name="message"
          />
        </InputField>

        <button className="button" type="submit">
          {loading ? <Loader /> : "Send"}
        </button>
      </div>
    </form>
  );
};

export default Contact;

import transporter from "./transporter.js";
import asyncHandler from "express-async-handler";

const sendEmail = asyncHandler(async (from, to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      text,
      html,
    });

    console.log("Email send: ", info.messageId);
  } catch (error) {
    throw new Error(error);
  }
});

export default sendEmail;

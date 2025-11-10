import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const sendEmail = async (email, otp) => {
  try {
    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: { name: "LinkedIn App", email: "emanualjoyalka@gmail.com" },
        to: [{ email }],
        subject: "Password Reset OTP",
        textContent: `Your OTP for password reset is ${otp}.`,
      },
      {
        headers: {
          accept: "application/json",
          "api-key": process.env.BREVO_API_KEY,
          "content-type": "application/json",
        },
      }
    );

    console.log("✅ Email sent successfully:", response.status);
  } catch (error) {
    console.error("❌ EMAIL SEND ERROR:", error.response?.data || error.message);
    throw new Error("Email sending failed");
  }
};

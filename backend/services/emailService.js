const nodemailer = require("nodemailer");

const sendOTPEmail = async (email, otp) => {
  const emailUser = process.env.EMAIL_USER;
  const emailPassword = process.env.EMAIL_APP_PASSWORD;

  if (!emailUser || !emailPassword) {
    throw new Error("Gmail credentials missing in .env file");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailUser,
      pass: emailPassword,
    },
  });

  await transporter.sendMail({
    from: `"InterviewiQ" <${emailUser}>`,
    to: email,
    subject: "InterviewiQ - Password Reset OTP",
    html: `
      <div style="font-family: Arial; padding: 20px;">
        <h2>InterviewiQ Password Reset</h2>
        <p>Your password reset OTP is:</p>
        <h1 style="letter-spacing: 8px;">${otp}</h1>
        <p>This OTP is valid for 10 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
        <p>Regards,<br/>InterviewiQ Team</p>
      </div>
    `,
  });
};

module.exports = { sendOTPEmail };
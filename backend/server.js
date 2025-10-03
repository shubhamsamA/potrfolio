const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  console.log("Received contact form submission:", { name, email, subject, message });

  // Configure the transporter for sending emails
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // Your email
      pass: process.env.EMAIL_PASS, // Your email password or app password
    },
  });

  // **Email to Admin**
  let mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER, // Your email where messages will be received
    subject: `New Contact Form Submission: ${subject}`,
    text: `You have received a new message from ${name} (${email}):\n\n${message}`,
  };

  // **Auto-reply to Sender (HTML Template)**
  let autoReplyOptions = {
    from: process.env.EMAIL_USER,
    to: email, // Send back to the user who filled the form
    subject: "Thank You for Contacting Us!",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #007BFF;">Hello ${name},</h2>
        <p>Thank you for reaching out! We have received your message:</p>
        <blockquote style="background: #f8f8f8; padding: 10px; border-left: 4px solid #007BFF;">
          ${message}
        </blockquote>
        <p>We will get back to you as soon as possible.</p>
        <p>Best regards,</p>
        <p><strong>Shubham kumar</strong></p>
        <hr>
        <p style="font-size: 12px; color: #777;">This is an automated response. Please do not reply to this email.</p>
      </div>
    `,
  };

  try {
    // Send main email to you (Admin)
    await transporter.sendMail(mailOptions);
    console.log("Email sent to admin");

    // Send auto-reply email (formatted)
    await transporter.sendMail(autoReplyOptions);
    console.log("Auto-reply sent to user");

    res.status(200).json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: "Failed to send message" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

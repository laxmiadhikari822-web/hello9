import nodemailer from 'nodemailer'

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  service :'gmail',
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "laxmiadhikari822@gmail.com",
    pass: "wlfjzlcqcekrsqzh",
  },
});

// Wrap in an async IIFE so we can use await.
export const sendMail=async (otp,email) => {
  const info = await transporter.sendMail({
    from: '"Maddison Foo Koch" <maddison53@ethereal.email>',
    to:  "laxmiadhikari822@gmail.com",
    subject: "Hello ✔",
    text: "Hello world?", // plain‑text body
    html: `<b>Your otp is : ${otp}. </b>`,
  });

  console.log("Message sent:", info.messageId);
};
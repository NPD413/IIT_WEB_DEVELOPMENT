require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: "dharaninp341@gmail.com",
    pass: "wzvk pqja qnvh gfvo",
  },
});

const mailOptions = {
  from:"dharaninp341@gmail.com",
  to: "dannywits2003@gmail.com",
  subject: 'Test Email',
  text: 'This is a simple test email sent directly from node!',
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Error sending email:', error);
  } else {
    console.log('Email sent successfully:', info.response);
  }
});
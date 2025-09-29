import nodemailer from 'nodemailer';
import { EMAIL_PASSWORD } from './env.js';

export const ACCOUNT_EMAIL = 'javascriptmastery@gmail.com'; // Replace with your Gmail email

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: ACCOUNT_EMAIL,
    pass: EMAIL_PASSWORD,
  },
});

export default transporter;
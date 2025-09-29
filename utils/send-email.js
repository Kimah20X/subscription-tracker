import transporter, { ACCOUNT_EMAIL } from '../config/nodemailer.js';
import { emailTemplates } from './email-template.js';
import dayjs from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat.js'; // For 'Do' format
dayjs.extend(advancedFormat);

export const sendReminderEmail = async ({ to, type, subscription }) => {
  if (!to || !type || !subscription) {
    throw new Error('Missing required parameters for sending email');
  }

  const template = emailTemplates.find(t => t.label === type);
  if (!template) {
    throw new Error('Invalid email type');
  }

  const mailInfo = {
    username: subscription.user.name,
    subscriptionName: subscription.name,
    renewalDate: dayjs(subscription.renewalDate).format('MMMM Do, YYYY'), // Format: "January 1st, 2030"
    planName: subscription.name, // Assuming plan name is same as subscription name
    price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`, // e.g., "USD 10 (monthly)"
    paymentMethod: subscription.paymentMethod,
  };

  const subject = template.generateSubject(mailInfo);
  const message = template.generateBody(mailInfo); // HTML message

  const mailOptions = {
    from: ACCOUNT_EMAIL,
    to: to,
    subject: subject,
    html: message,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
    } else {
      console.log('Email sent:', info.response);
    }
  });
};
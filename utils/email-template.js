// This file would contain functions to generate HTML email bodies and subjects dynamically.

const emailTemplates = [
  {
    label: '7 days before reminder',
    generateSubject: (mailInfo) => `Reminder: Your ${mailInfo.subscriptionName} subscription renews in 7 Days`,
    generateBody: (mailInfo) => `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <p>Hello ${mailInfo.username},</p>
        <p>Your <strong>${mailInfo.subscriptionName}</strong> subscription is set to renew on <strong>${mailInfo.renewalDate}</strong>.</p>
        <p><strong>Plan:</strong> ${mailInfo.planName}</p>
        <p><strong>Price:</strong> ${mailInfo.price}</p>
        <p><strong>Payment Method:</strong> ${mailInfo.paymentMethod}</p>
        <p>If you'd like to make changes or cancel the subscription, visit your account settings before the renewal date or contact our team.</p>
        <p>Thank you!</p>
      </div>
    `,
  },
  {
    label: '5 days before reminder',
    generateSubject: (mailInfo) => `Reminder: Your ${mailInfo.subscriptionName} subscription renews in 5 Days`,
    generateBody: (mailInfo) => `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <p>Hello ${mailInfo.username},</p>
        <p>Your <strong>${mailInfo.subscriptionName}</strong> subscription is set to renew on <strong>${mailInfo.renewalDate}</strong>.</p>
        <p><strong>Plan:</strong> ${mailInfo.planName}</p>
        <p><strong>Price:</strong> ${mailInfo.price}</p>
        <p><strong>Payment Method:</strong> ${mailInfo.paymentMethod}</p>
        <p>If you'd like to make changes or cancel the subscription, visit your account settings before the renewal date or contact our team.</p>
        <p>Thank you!</p>
      </div>
    `,
  },
  {
    label: '2 days before reminder',
    generateSubject: (mailInfo) => `Final Reminder: Your ${mailInfo.subscriptionName} subscription renews in 2 Days`,
    generateBody: (mailInfo) => `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <p>Hello ${mailInfo.username},</p>
        <p>This is a **final reminder** for your <strong>${mailInfo.subscriptionName}</strong> subscription set to renew on <strong>${mailInfo.renewalDate}</strong>.</p>
        <p><strong>Plan:</strong> ${mailInfo.planName}</p>
        <p><strong>Price:</strong> ${mailInfo.price}</p>
        <p><strong>Payment Method:</strong> ${mailInfo.paymentMethod}</p>
        <p>Please make sure to review your account settings if you wish to make any changes or cancel.</p>
        <p>Thank you!</p>
      </div>
    `,
  },
  {
    label: '1 days before reminder',
    generateSubject: (mailInfo) => `Final Reminder: Your ${mailInfo.subscriptionName} subscription renews Tomorrow!`,
    generateBody: (mailInfo) => `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <p>Hello ${mailInfo.username},</p>
        <p>This is your **last chance reminder**! Your <strong>${mailInfo.subscriptionName}</strong> subscription is set to renew **tomorrow** on <strong>${mailInfo.renewalDate}</strong>.</p>
        <p><strong>Plan:</strong> ${mailInfo.planName}</p>
        <p><strong>Price:</strong> ${mailInfo.price}</p>
        <p><strong>Payment Method:</strong> ${mailInfo.paymentMethod}</p>
        <p>Act now if you plan to make changes or cancel your subscription.</p>
        <p>Thank you!</p>
      </div>
    `,
  },
];

export { emailTemplates };
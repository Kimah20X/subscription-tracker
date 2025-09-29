import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { serve } = require('@upstash/workflow-express');

import dayjs from 'dayjs';
import isBefore from 'dayjs/plugin/isBefore.js';
import isSame from 'dayjs/plugin/isSame.js'; // Added for `isSame()`
import add from 'dayjs/plugin/add.js';
dayjs.extend(isBefore);
dayjs.extend(isSame); // Extend dayjs with isSame
dayjs.extend(add);

import Subscription from '../models/subscription.model.js';
import { sendReminderEmail } from '../utils/send-email.js';

// The main workflow function, wrapped by Upstash's serve
export const sendReminders = serve(async (context) => {
  const { subscriptionId } = context.requestPayload; // Get subscription ID from workflow payload

  const fetchSubscription = async (context, subscriptionId) => {
    return await context.run(async () => {
      return await Subscription.findById(subscriptionId).populate({
        path: 'user',
        select: 'name email'
      });
    });
  };

  const subscription = await fetchSubscription(context, subscriptionId);

  // Exit conditions for the workflow
  if (!subscription || subscription.status !== 'active') {
    console.log('Stopping workflow: Subscription not found or not active');
    return;
  }

  const renewalDate = dayjs(subscription.renewalDate);
  const now = dayjs();

  if (renewalDate.isBefore(now, 'day')) { // Compare only day, not time
    console.log(`Renewal date has passed for subscription with ID: ${subscriptionId}. Stopping workflow.`);
    return;
  }

  const reminders = [1, 5, 7, 50]; // Days before renewal to send reminders

  for (const daysBefore of reminders) {
    const reminderDate = renewalDate.subtract(daysBefore, 'day');

    if (reminderDate.isAfter(now, 'day')) { // Only sleep if reminder date is in the future
      await sleepUntilReminder(context, `${daysBefore} days before`, reminderDate.toDate());
    }

    // Trigger reminder only if the current day is the same as the reminder date
    if (now.isSame(reminderDate, 'day')) {
      await triggerReminder(context, `${daysBefore} days before reminder`, subscription);
    }
  }
});

// Helper function to pause workflow execution
const sleepUntilReminder = async (context, label, date) => {
  console.log(`Sleeping until ${label} reminder at ${date}`);
  await context.sleepUntil(label, date);
};

// Helper function to trigger reminder actions (e.g., sending email)
const triggerReminder = async (context, label, subscription) => {
  console.log(`Triggering ${label}`);
  await context.run(async () => {
    await sendReminderEmail({
      to: subscription.user.email,
      type: label,
      subscription: subscription,
    });
  });
};
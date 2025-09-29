import Subscription from '../models/subscription.model.js';
import User from '../models/user.model.js'; // Potentially needed for population/validation
import dayjs from 'dayjs'; // Needed for date operations
import { workflowClient } from '../config/upstash.js';
import { SERVER_URL } from '../config/env.js';

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body, // Subscription details from request body
      user: req.user._id, // User ID from authorized request
    });

    await workflowClient.trigger({
      url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
      method: 'POST',
      body: { subscriptionId: subscription._id },
    });

    res.status(201).json({ success: true, data: subscription });
  } catch (error) {
    next(error); // Pass error to global error handler
  }
};

export const getSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find().populate({
      path: 'user',
      select: 'name email'
    });
    res.status(200).json({ success: true, data: subscriptions });
  } catch (error) {
    next(error);
  }
};

export const getSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id).populate({
      path: 'user',
      select: 'name email'
    });
    if (!subscription) {
      const error = new Error('Subscription not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ success: true, data: subscription });
  } catch (error) {
    next(error);
  }
};

export const getUserSubscriptions = async (req, res, next) => {
  try {
    // Check if the requesting user is the owner of the account
    if (req.user._id.toString() !== req.params.id.toString()) {
      const error = new Error('You are not the owner of this account');
      error.statusCode = 401; // Unauthorized
      throw error;
    }

    const subscriptions = await Subscription.find({ user: req.params.id });
    res.status(200).json({ success: true, data: subscriptions });
  } catch (error) {
    next(error); // Pass error to global error handler
  }
};

// Placeholder for other subscription controllers (update, delete, cancel, upcoming)
// export const updateSubscription = async (req, res, next) => { ... };
// export const deleteSubscription = async (req, res, next) => { ... };
// export const cancelSubscription = async (req, res, next) => { ... };
// export const getUpcomingRenewals = async (req, res, next) => { ... };
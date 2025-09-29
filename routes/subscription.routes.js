import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js';
import {
  createSubscription,
  getUserSubscriptions,
  getSubscriptions, // Assumed, for all subscriptions
  getSubscription,  // Assumed, for single subscription
  // Add other subscription controllers here (update, delete, cancel, upcoming)
} from '../controllers/subscription.controller.js';

const subscriptionRouter = Router();

subscriptionRouter.get('/', authorize, getSubscriptions); // Assumed to be protected
subscriptionRouter.get('/:id', authorize, getSubscription); // Assumed to be protected
subscriptionRouter.post('/', authorize, createSubscription);
subscriptionRouter.put('/:id', (req, res) => res.send({ title: 'Update a Subscription' }));
subscriptionRouter.delete('/:id', (req, res) => res.send({ title: 'Delete a Subscription' }));
subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions);
subscriptionRouter.put('/:id/cancel', (req, res) => res.send({ title: 'Cancel Subscription' }));
subscriptionRouter.get('/upcoming-renewals', (req, res) => res.send({ title: 'Get Upcoming Renewals' }));

export default subscriptionRouter;
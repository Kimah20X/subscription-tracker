import { Router } from 'express';
import { getUsers, getUser } from '../controllers/user.controller.js';
import authorize from '../middlewares/auth.middleware.js';

const userRouter = Router();

userRouter.get('/', getUsers);
userRouter.get('/:id', authorize, getUser);
// Placeholder for other user operations (create, update, delete)
userRouter.post('/', (req, res) => res.send({ title: 'Create New User' }));
userRouter.put('/:id', (req, res) => res.send({ title: 'Update User' }));
userRouter.delete('/:id', (req, res) => res.send({ title: 'Delete a User' }));


export default userRouter;